'use strict'

const t = require('tap')
const SemVer = require('../../classes/semver')

t.test('identical versions compare equal without comparing components', t => {
  const version = new SemVer('1.2.3')
  version.compareMain = () => {
    throw new Error('identical versions should not compare components')
  }
  t.equal(version.compare(new SemVer('1.2.3')), 0)
  t.end()
})
