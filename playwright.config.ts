import { defineConfig } from '@playwright/test';

export default defineConfig({
	webServer: { command: 'npm run build && npm run preview', port: 4173 },
	testMatch: '**/*.e2e.{ts,js}',
	snapshotPathTemplate: '{testDir}/e2e-snapshots/{arg}{ext}',
	use: { viewport: { width: 1440, height: 1000 } },
	expect: { toHaveScreenshot: { animations: 'disabled', caret: 'hide' } }
});
