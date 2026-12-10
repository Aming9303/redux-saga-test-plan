const { call, put } = require('redux-saga/effects');

const api = {
  fetchUser() {
    throw new Error(
      'The example must provide the API response; no network calls',
    );
  },
};

function* loadUser(id) {
  const user = yield call(api.fetchUser, id);
  yield put({ type: 'USER_RECEIVED', payload: user });
  return user.id;
}

module.exports = { api, loadUser };
