import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: './openapi.yaml',
    output: {
      mode: 'single',
      target: 'src/api/generated/index.ts',
      schemas: 'src/api/generated/model',
      client: 'axios',
      mock: false,
      clean: true,
      override: {
        mutator: 'src/api/mutator/custom-instance.ts',
      },
    },
  },
});
