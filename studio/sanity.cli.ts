import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'svgtaqnl',
    dataset: 'production'
  },
  typegen: {
    enabled: true,
    path: '../web/{app,components,sanity,lib}/**/*.{ts,tsx}',
    schema: 'schema.json',
    generates: '../web/sanity.types.ts',
    overloadClientMethods: true,
  },
  studioHost: 'sawmeeracharya',
  deployment: {
    appId: 'dk2pzpxirucmk73at6pax8ug',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
