'use strict'

const t = require('tap')
const { compareIdentifiers } = require('../..')

t.equal(compareIdentifiers('2', 2), 0, 'numeric string and equal number compare equally')
t.equal(compareIdentifiers('10', 2), 1, 'numeric string compares numerically to a number')
