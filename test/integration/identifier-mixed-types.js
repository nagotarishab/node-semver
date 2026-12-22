'use strict'

const t = require('tap')
const { compareIdentifiers } = require('../..')

t.equal(compareIdentifiers('2', 2), 0, 'numeric string and number compare equally')
