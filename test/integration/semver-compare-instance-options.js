'use strict'

const t = require('tap')
const { SemVer } = require('../..')

t.test('compare uses the supplied SemVer instance even with different options', t => {
  const left = new SemVer('1.0.0')
  const right = new SemVer('2.0.0', { loose: true })
  right.major = 0

  t.equal(left.compare(right), 1, 'compares the instance rather than reparsing its version')
  t.end()
})
