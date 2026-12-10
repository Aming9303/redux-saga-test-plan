# Testing Framework Examples

Both APIs work independently of the test runner. `testSaga` checks a generator's
effect sequence synchronously and throws on a mismatch. `expectSaga().run()`
returns a promise: return or await it so the runner observes assertion failures.

The [runnable examples](https://github.com/jfairbank/redux-saga-test-plan/tree/master/examples/frameworks)
use one finite `loadUser` saga, with no server, credentials or network traffic.
They demonstrate both APIs under all five runners requested in issue #109.

## Run from a Checkout

Build the library first; the example package installs that local build rather
than an unrelated published version. Use Node 16 for the pinned legacy runners.

```sh
yarn install --frozen-lockfile
yarn build
cd examples/frameworks
npm install
npm test
npm run test:failures
```

Individual commands are `npm run test:jest`, `test:mocha`, `test:jasmine`,
`test:tape`, and `test:ava`. Run them in `examples/frameworks`. If the library
build changes, reinstall the local file dependency before validating again.
The root package's dependency versions and default test command are unchanged.

## Shared Saga Assertions

`saga.js` yields a `call(api.fetchUser, 42)`, dispatches `USER_RECEIVED` and
returns the user ID. The API throws if accidentally executed. In `assertions.js`,
the unit example advances the generator with `.next(user)`, asserts its `call`
and `put`, then checks `.returns(42)` (which asserts generator completion too).
The integration example supplies
the call response with `.provide(...)`, asserts the emitted `put` and return
value, and returns `.run()`. No timeout suppression or silent failure is needed.

## Runner-Specific Completion

| Runner | Entry point | How completion and failures reach the runner |
| --- | --- | --- |
| Jest | `bdd.test.js` | The asynchronous `it` returns the `.run()` promise. |
| Mocha | `bdd.test.js` | The same promise-returning test is used unchanged. |
| Jasmine | `bdd.test.js` | The same promise-returning spec is used unchanged. |
| Tape | `tape.test.js` | Success calls `t.end()`; rejection calls `t.end(error)`. Synchronous errors also reach `t.end(error)`. |
| AVA | `ava.test.js` | The asynchronous test awaits the promise before recording `t.pass()`. |

Avoid starting `.run()` without returning/awaiting it, calling `done()` before
it settles, or catching a rejection without failing the test. Those patterns
can produce false-positive tests.

## Verify Failure Reporting

`npm run test:failures` runs each real runner with a deliberately incorrect
`put` expectation (`Wrong` instead of `Ada`). Each must exit nonzero and report
`USER_RECEIVED`. The check fails if a runner exits successfully, crashes without
the expected assertion message, or times out. It does not rewrite test files.
The environment switch is used only for this negative check; normal tests run
with the correct expectation.
