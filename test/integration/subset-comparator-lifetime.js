'use strict'

const t = require('tap')
const semver = require('../..')

t.test('subset reuses its minimum comparator for wildcard ranges', t => {
  const original = semver.Comparator.prototype.parse
  const minimums = []
  semver.Comparator.prototype.parse = function (value) {
    minimums.push([value, this])
    return original.call(this, value)
  }
  try {
    t.equal(semver.subset('*', '>=1.0.0'), false)
    t.equal(semver.subset('*', '>=1.0.0'), false)
    t.equal(minimums.length, 2, 'only the domain comparators are parsed')
  } finally {
    semver.Comparator.prototype.parse = original
  }
  t.end()
})
