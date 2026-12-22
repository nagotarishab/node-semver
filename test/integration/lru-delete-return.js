'use strict'

const t = require('tap')
const LRUCache = require('../../internal/lrucache.js')

t.test('delete returns the map delete result', t => {
  const cache = new LRUCache()
  cache.map = new Map([['key', 'value']])
  cache.map.delete = function (key) {
    Map.prototype.delete.call(this, key)
    return false
  }

  t.equal(cache.delete('key'), false)
  t.equal(cache.map.has('key'), false)
  t.equal(cache.delete('key'), false)
  t.end()
})
