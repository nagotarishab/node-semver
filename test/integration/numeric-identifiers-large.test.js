'use strict'

const t = require('tap')
const { compareIdentifiers } = require('../../internal/identifiers')

t.test('numeric identifiers compare numerically including negative numbers', t => {
  t.equal(compareIdentifiers(-1, 2), -1)
  t.equal(compareIdentifiers(2, -1), 1)
  t.end()
})
