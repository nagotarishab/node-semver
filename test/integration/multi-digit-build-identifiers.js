'use strict'

const t = require('tap')
const semver = require('../..')

t.test('build identifiers compare multi-digit numbers numerically', t => {
  t.ok(semver.compareBuild('1.0.0+11', '1.0.0+100') < 0)
  t.ok(semver.compareBuild('1.0.0+100', '1.0.0+11') > 0)
  t.end()
})
