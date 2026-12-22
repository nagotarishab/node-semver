'use strict'

const t = require('tap')
const { SemVer } = require('../..')

t.test('compare rejects non-string inputs even when version matches', t => {
  const version = new SemVer('1.2.3')
  version.version = 123
  t.throws(() => version.compare(123), TypeError)
  t.end()
})
