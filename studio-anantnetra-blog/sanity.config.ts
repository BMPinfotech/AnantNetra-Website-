import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {presentationTool} from 'sanity/presentation'
import {codeInput} from '@sanity/code-input'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {blogStructure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'AnantNetra Content',

  projectId: 'z7yk6wed',
  dataset: 'production',

  plugins: [
    structureTool({structure: blogStructure}),
    presentationTool({
      previewUrl: {
        initial: new URL(
          '/blog',
          process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000',
        ).toString(),
        previewMode: {
          enable: '/api/draft-mode/enable',
          shareAccess: false,
        },
      },
    }),
    codeInput(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
