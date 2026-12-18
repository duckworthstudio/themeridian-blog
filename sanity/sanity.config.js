import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';
import AnalyticsTool from './tools/AnalyticsTool';

export default defineConfig({
  name: 'default',
  title: 'theMeridian Studio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  tools: (prev) => [
    ...prev,
    {
      name: 'analytics',
      title: 'Analytics',
      component: AnalyticsTool,
    },
  ],
  schema: { types: schemaTypes },
});
