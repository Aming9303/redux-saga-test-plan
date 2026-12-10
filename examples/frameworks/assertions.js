const { expectSaga, testSaga } = require('redux-saga-test-plan');
const { call } = require('redux-saga/effects');
const { api, loadUser } = require('./saga');

const user = { id: 42, name: 'Ada' };

function unit() {
  testSaga(loadUser, 42)
    .next()
    .call(api.fetchUser, 42)
    .next(user)
    .put({ type: 'USER_RECEIVED', payload: user })
    .next()
    .returns(42);
}

function integration() {
  // A deliberate wrong expectation is used only by test:failures.
  const expected = process.env.EXAMPLE_WRONG_EXPECTATION
    ? { id: 42, name: 'Wrong' }
    : user;
  return expectSaga(loadUser, 42)
    .provide([[call(api.fetchUser, 42), user]])
    .put({ type: 'USER_RECEIVED', payload: expected })
    .returns(42)
    .run();
}

module.exports = { unit, integration };
