'use strict'

const t = require('tap')
const SemVer = require('../../classes/semver')

t.test('compare accepts the instance’s current version string', t => {
  const version = new SemVer('1.2.3')
  version.version = 'not a valid version'
  t.equal(version.compare(version.version), 0)
  t.end()
})
