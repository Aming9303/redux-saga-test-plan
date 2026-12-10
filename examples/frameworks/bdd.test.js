const { unit, integration } = require('./assertions');

// Jest, Mocha and Jasmine all await a returned promise.
describe('loadUser', () => {
  it('checks each effect with testSaga', () => {
    unit();
  });

  it('runs a provided API response with expectSaga', () => integration());
});
