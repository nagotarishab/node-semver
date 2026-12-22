'use strict'

const t = require('tap')
const { compareIdentifiers } = require('../..')

t.test('compares numeric identifiers numerically even when negative', t => {
  t.equal(compareIdentifiers(-1, 2), -1)
  t.equal(compareIdentifiers(2, -1), 1)
  t.equal(compareIdentifiers(-1, -1), 0)
  t.end()
})
