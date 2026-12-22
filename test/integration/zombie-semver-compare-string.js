'use strict'

const t = require('tap')
const { SemVer } = require('../..')

t.test('SemVer.compare accepts version strings', t => {
  const version = new SemVer('1.2.3')
  t.equal(version.compare('1.2.3'), 0)
  t.equal(version.compare('1.2.4'), -1)
  t.equal(version.compare('1.2.2'), 1)
  t.throws(() => version.compare('not a version'), TypeError)
  version.version = 'not a version'
  t.equal(version.compare('not a version'), 0, 'identical version strings compare equal')
  t.end()
})
