import { MonitorState, MonitorTarget } from '@/types/config'
import MonitorDetail from './MonitorDetail'
import { pageConfig } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

function countDown(state: MonitorState, ids: string[]) {
  let down = 0
  for (const id of ids) {
    const inc = state.incident[id]
    if (inc && inc.length > 0 && inc.slice(-1)[0].end === null) down++
  }
  return down
}

export default function MonitorList({
  monitors,
  state,
}: {
  monitors: MonitorTarget[]
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const group = pageConfig.group
  const grouped = group && Object.keys(group).length > 0

  const section = (name: string | null, items: MonitorTarget[]) => {
    const down = countDown(
      state,
      items.map((m) => m.id)
    )
    return (
      <section className="mx-section" key={name ?? 'all'}>
        {name && (
          <div className="mx-section-head">
            <h2>{name}</h2>
            <span style={{ color: down === 0 ? 'var(--mx-ok)' : down === items.length ? 'var(--mx-down)' : 'var(--mx-warn)' }}>
              {items.length - down}/{items.length} {t('Operational')}
            </span>
          </div>
        )}
        <div className="mx-card">
          {items.map((monitor) => (
            <div className="mx-row" key={monitor.id}>
              <MonitorDetail monitor={monitor} state={state} />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <div className="mx-container">
      {grouped
        ? Object.keys(group!).map((name) =>
            section(
              name,
              group![name]
                .map((id) => monitors.find((m) => m.id === id))
                .filter((m): m is MonitorTarget => !!m)
            )
          )
        : section(null, monitors)}
    </div>
  )
}
