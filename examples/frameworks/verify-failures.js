const { spawnSync } = require('child_process');

const npm = process.env.npm_execpath;
if (!npm) throw new Error('Run this check through npm run test:failures');

for (const runner of ['jest', 'mocha', 'jasmine', 'tape', 'ava']) {
  const result = spawnSync(process.execPath, [npm, 'run', `test:${runner}`], {
    cwd: __dirname,
    env: { ...process.env, EXAMPLE_WRONG_EXPECTATION: '1' },
    encoding: 'utf8',
    timeout: 60000,
  });
  const output = `${result.stdout || ''}\n${result.stderr || ''}`;
  if (
    result.error ||
    result.status === null ||
    result.status === 0 ||
    !output.includes('USER_RECEIVED')
  ) {
    throw new Error(
      `${runner} did not report the deliberately wrong put expectation\n${output}`,
    );
  }
  console.log(`${runner}: asynchronous assertion failure correctly reported`);
}
