'use strict'

const t = require('tap')
const semver = require('../..')

const numeric = `1.0.0-${'1' + '0'.repeat(200)}`
const alphanumeric = '1.0.0-1e200'

t.equal(semver.compare(numeric, alphanumeric), -1,
  'a numeric prerelease identifier sorts before an alphanumeric one even when their numeric values coincide')
t.equal(semver.compare(alphanumeric, numeric), 1,
  'the reverse comparison preserves the ordering')
