'use strict'

const t = require('tap')
const SemVer = require('../../classes/semver')

t.test('comparing identical versions skips component comparison', t => {
  const version = new SemVer('1.2.3-alpha.1')
  const other = new SemVer('1.2.3-alpha.1')
  version.compareMain = () => {
    throw new Error('identical versions should not compare components')
  }
  t.equal(version.compare(other), 0)
  t.end()
})
