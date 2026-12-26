#!/usr/bin/env node
/**
 * check.mjs: everything to run before a commit, in one command.
 *
 *   npm run check
 *
 * Runs in order and stops at the first failure (fast checks first, so a typo fails in
 * seconds, not after the long tests):
 *   1. typecheck      tsc. It also proves the eleven languages are complete: a missing text
 *                     in src/core/i18n.ts is a type error.
 *   2. unit tests     Vitest: audio features against the Python reference, the decision
 *                     rule, the resampler, and the accuracy gate on the 62 real phone
 *                     recordings (about 3 minutes).
 *   3. build          the language pages and the production build in dist/
 *   4. browser tests  Playwright against that build, with a fake microphone. One test
 *                     fails if the app talks to any other server.
 *
 * GitHub runs the same command on every push.
 */
import {spawnSync} from 'node:child_process';

const env = {
    ...process.env,
    PLAYWRIGHT_HOST_PLATFORM_OVERRIDE: process.env.PLAYWRIGHT_HOST_PLATFORM_OVERRIDE || 'ubuntu24.04-x64',
};

const steps = [
    {name: 'Typecheck', cmd: 'npx', args: ['tsc', '-p', 'tsconfig.json', '--noEmit'], hint: 'Fix the TypeScript errors above.'},
    {name: 'Unit tests', cmd: 'npx', args: ['vitest', 'run'], hint: 'See the failing tests above.'},
    {name: 'Build', cmd: 'npm', args: ['run', 'build', '--silent'], hint: 'Fix the build errors above.'},
    {
        name: 'Browser tests',
        cmd: 'npx',
        args: ['playwright', 'test'],
        hint: 'See the failing tests above. `npx playwright show-report` opens the details.',
    },
];

const started = Date.now();
const times = [];
for (const [i, step] of steps.entries()) {
    console.log(`\n▶ ${i + 1}/${steps.length} ${step.name}…`);
    const t0 = Date.now();
    const r = spawnSync(step.cmd, step.args, {stdio: 'inherit', env});
    times.push(`${step.name} ${Math.round((Date.now() - t0) / 1000)} s`);
    if (r.status !== 0) {
        console.error(`\n✖ ${step.name} failed. ${step.hint}`);
        const skipped = steps.slice(i + 1).map((s) => s.name.toLowerCase());
        if (skipped.length) console.error(`  Not run yet: ${skipped.join(', ')}.`);
        console.error('  Fix it, then run `npm run check` again.');
        process.exit(1);
    }
}
console.log(`\n✓ All checks passed in ${Math.round((Date.now() - started) / 1000)} s (${times.join(', ')}). Safe to commit.`);
