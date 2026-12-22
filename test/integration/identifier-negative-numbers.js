const t = require('tap')
const { compareIdentifiers } = require('../..')

t.test('numeric identifiers are compared numerically even when negative', t => {
  t.equal(compareIdentifiers(-2, 1), -1)
  t.equal(compareIdentifiers(1, -2), 1)
  t.end()
})
