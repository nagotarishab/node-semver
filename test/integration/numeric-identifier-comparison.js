'use strict'

const t = require('tap')
const { compareIdentifiers } = require('../..')

t.test('compares numeric identifiers numerically', t => {
  t.equal(compareIdentifiers(-1, 2), -1)
  t.equal(compareIdentifiers(2, -1), 1)
  t.end()
})
