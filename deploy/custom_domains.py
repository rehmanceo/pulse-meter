# Attaches custom domains to the Pages project and creates proxied CNAME records.
# Idempotent: safe to run on every deploy.
import os
import sys
import requests

ACCOUNT = os.environ["CLOUDFLARE_ACCOUNT_ID"]
PROJECT = "uptimeflare"
# (hostname, zone name)
DOMAINS = [
    ("status.atomsdesk.com", "atomsdesk.com"),
    ("status.megatrix.io", "megatrix.io"),
]

api = "https://api.cloudflare.com/client/v4"
h = {"Authorization": f"Bearer {os.environ['CLOUDFLARE_API_TOKEN']}"}

project = requests.get(f"{api}/accounts/{ACCOUNT}/pages/projects/{PROJECT}", headers=h).json()
if not project.get("success"):
    print("Cannot read Pages project:", project)
    sys.exit(1)
target = project["result"]["subdomain"]
failed = False

for host, zone in DOMAINS:
    # DNS record (optional: skipped if the token has no zone access;
    # then add the CNAME by hand: host -> target, proxied)
    z = requests.get(f"{api}/zones", headers=h, params={"name": zone}).json()
    if not z.get("success") or not z["result"]:
        print(f"No zone access for {zone}; skipping DNS. Add manually: CNAME {host} -> {target} (proxied)")
    else:
        zone_id = z["result"][0]["id"]
        body = {"type": "CNAME", "name": host, "content": target, "proxied": True}
        existing = requests.get(f"{api}/zones/{zone_id}/dns_records", headers=h, params={"name": host}).json()
        recs = existing.get("result") or []
        if recs:
            r = requests.put(f"{api}/zones/{zone_id}/dns_records/{recs[0]['id']}", headers=h, json=body).json()
        else:
            r = requests.post(f"{api}/zones/{zone_id}/dns_records", headers=h, json=body).json()
        print(f"DNS {host} -> {target}: success={r.get('success')} {r.get('errors') or ''}")

    # Pages custom domain
    r = requests.post(f"{api}/accounts/{ACCOUNT}/pages/projects/{PROJECT}/domains", headers=h, json={"name": host}).json()
    ok = r.get("success") or any(e.get("code") == 8000018 for e in r.get("errors", []))  # already added
    print(f"Pages domain {host}: success={r.get('success')} {r.get('errors') or ''}")
    failed |= not ok

sys.exit(1 if failed else 0)
