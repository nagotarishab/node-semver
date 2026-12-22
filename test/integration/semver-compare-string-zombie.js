'use strict'

const t = require('tap')
const SemVer = require('../../classes/semver')

t.equal(new SemVer('1.2.3').compare('1.2.3'), 0, 'compares an identical version string')
t.equal(new SemVer('1.2.3').compare('1.2.4'), -1, 'compares a later version string')
t.equal(new SemVer('1.2.3').compare('1.2.2'), 1, 'compares an earlier version string')
t.throws(() => new SemVer('1.2.3').compare({ version: '1.2.3' }), TypeError, 'rejects a non-SemVer object')
