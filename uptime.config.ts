// This is a simplified example config file for quickstart
// Some not frequently used features are omitted/commented out here
// For a full-featured example, please refer to `uptime.config.full.ts`

// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  title: 'Megatrix Status',
  links: [
    { link: 'https://megatrix.io', label: 'Megatrix' },
  ],
}

const workerConfig: WorkerConfig = {
  monitors: [
    {
      id: 'atoms_desk',
      name: 'Atoms Desk',
      method: 'GET',
      target: 'https://atomsdesk.com',
      statusPageLink: 'https://atomsdesk.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    // TODO: add Slot Link, Glass House and GHL monitors (need their URLs)
  ],
  // Notifications are not configured yet (add a webhook here, see uptime.config.full.ts)
  notification: {
    timeZone: 'America/New_York',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
