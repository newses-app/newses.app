import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';
import { filledExampleDeployConfig } from './infra/src/example-deploy-config.ts';

// Tests synthesise against the example, never a real deployment's config.
const deployConfig = join(mkdtempSync(join(tmpdir(), 'newses-site-deploy-config-')), 'config.json');
writeFileSync(deployConfig, filledExampleDeployConfig());

export default defineConfig({
  test: {
    include: ['.vitepress/**/*.test.ts', 'scripts/**/*.test.ts', 'infra/src/**/*.test.ts'],
    // Synthesising the stacks takes a few seconds.
    testTimeout: 60_000,
    env: { NEWSES_SITE_DEPLOY_CONFIG: deployConfig },
  },
});
