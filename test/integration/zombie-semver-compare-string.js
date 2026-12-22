'use strict'

const t = require('tap')
const { SemVer } = require('../..')

t.test('SemVer compares against version strings', t => {
  const version = new SemVer('1.2.3')
  t.equal(version.compare('1.2.3'), 0, 'equal versions')
  t.equal(version.compare('1.2.4'), -1, 'later version')
  t.equal(version.compare('1.2.2'), 1, 'earlier version')
  const loose = new SemVer('01.2.3', { loose: true })
  t.equal(version.compare(loose), 0, 'compares an already parsed loose version')
  const modified = new SemVer('1.2.3')
  modified.version = 'not-a-version'
  t.equal(modified.compare('not-a-version'), 0, 'identical version strings short-circuit')
  t.end()
})
