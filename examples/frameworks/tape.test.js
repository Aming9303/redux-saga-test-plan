const test = require('tape');
const { unit, integration } = require('./assertions');

test('testSaga checks each effect', t => {
  try {
    unit();
    t.pass('effect sequence matches');
    t.end();
  } catch (error) {
    t.end(error);
  }
});

test('expectSaga runs a provided API response', t => {
  integration().then(
    () => {
      t.pass('saga assertions completed');
      t.end();
    },
    error => t.end(error),
  );
});
