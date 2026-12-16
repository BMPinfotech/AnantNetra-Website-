import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'z7yk6wed',
    dataset: 'production'
  },
  project: {
    basePath: '/studio',
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
    appId: 'flyr56dgj83ijtwf4dxz9q25',
  },
})
