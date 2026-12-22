const t = require('tap')
const SemVer = require('../../classes/semver')

t.test('compare returns zero for the current version string without reparsing', t => {
  const version = new SemVer('1.2.3')
  version.version = 'not a valid version'
  t.equal(version.compare(version.version), 0)
  t.end()
})
