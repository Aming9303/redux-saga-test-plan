const test = require('ava');
const { unit, integration } = require('./assertions');

test('testSaga checks each effect', t => {
  unit();
  t.pass();
});

test('expectSaga runs a provided API response', async t => {
  await integration();
  t.pass();
});
