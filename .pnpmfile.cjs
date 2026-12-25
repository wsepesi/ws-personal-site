// typescript-eslint still needs the TS 6 compiler API; give it a private copy
function readPackage(pkg) {
  if (pkg.name === 'typescript-eslint' || pkg.name === 'ts-api-utils' || pkg.name?.startsWith('@typescript-eslint/')) {
    if (pkg.peerDependencies?.typescript) {
      delete pkg.peerDependencies.typescript
      pkg.dependencies = { ...pkg.dependencies, typescript: '6.0.3' }
    }
  }
  return pkg
}
module.exports = { hooks: { readPackage } }
