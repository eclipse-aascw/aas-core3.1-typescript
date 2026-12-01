# Changelog

## 1.1.0 (unreleased)

* Fix `import` of the package in Node.js: the ES module build used
  extension-less relative imports, which Node.js does not resolve, so only
  `require` worked. The ES module files are now `.mjs`.
* Compile the JavaScript to ES2020 instead of ES5 (CommonJS build), the same
  target as the dependency xmlsax-typescript
* Remove the rollup bundles `dist/bundles/bundle.esm(.min).js`, which were not
  part of the package exports
* Build with tsup and test with vitest instead of Babel, rollup and jest;
  test on Node.js 22 and 24

## 1.0.2 (2026-12-01)

* Accept an XML declaration and processing instructions before the root element in `fromXmlString` (#8)
* Depend on xmlsax-typescript 1.0.1 instead of the release candidate 1.0.0-rc.2
* Move the repository to the Eclipse AAS Core Works project
  (https://github.com/eclipse-aascw/aas-core3.1-typescript), and update the package metadata and links
* Publish to npm through trusted publishing with provenance
* Add SECURITY.md and NOTICE.md
* Add REUSE-compliant copyright and license headers, and attribute the AAS specification text (CC-BY-4.0)
* Document XML de/serialization in the README

## 1.0.1 (2026-05-19)

* Add XML de/serialization (`xmlization`), generated with aas-core-codegen 0.0.25
* Fix incorrectly escaped whitespace in the generated regular expressions
* Use the test data from aas-core-testdatagen

## 1.0.0 (2026-01-23)

* First release on npm

## 1.0.0-rc.1 (2025-12-09)

* Initial version, ready for the first reviews
