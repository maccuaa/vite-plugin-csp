# Changelog

## [2.4.0](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.3.0...vite-plugin-bun-csp-v2.4.0) (2026-12-23)


### Features

* generate type declarations with Bun.build's dts option ([d1dfe76](https://github.com/maccuaa/vite-plugin-csp/commit/d1dfe7602d22da779689ce11a65a0705a8c6d94c))

## [2.3.0](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.2.0...vite-plugin-bun-csp-v2.3.0) (2026-11-02)


### Features

* **vite-plugin-bun-csp:** support Vite 8 ([d0bf472](https://github.com/maccuaa/vite-plugin-csp/commit/d0bf4726d64405a97f1083221f7fa3613ecb026a))


### Bug Fixes

* compute each page's CSP from its own copy of the policy ([b6ae59a](https://github.com/maccuaa/vite-plugin-csp/commit/b6ae59af3da76671c08123e1ed6981060ce8f301))
* document sha384 as the default hash algorithm ([55fc459](https://github.com/maccuaa/vite-plugin-csp/commit/55fc45928baa34a640f8217d061f506f5ff8b14f))
* keep 'self' in the style-src and font-src the plugin creates ([a1d8922](https://github.com/maccuaa/vite-plugin-csp/commit/a1d8922c8f755eee87f7e322009bf345d16af1a2))
* **vite-plugin-bun-csp:** ship self-contained type declarations ([a77c78d](https://github.com/maccuaa/vite-plugin-csp/commit/a77c78d9f836c45084c94a419878c6d2ffcaa52d))

## [2.2.0](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.1.3...vite-plugin-bun-csp-v2.2.0) (2026-08-24)


### Features

* support multi-page apps in vite plugin and CLI ([88f2b53](https://github.com/maccuaa/vite-plugin-csp/commit/88f2b538e9d72250d7f5a2827c9147b63f949347))


### Bug Fixes

* dedupe stylesheet origins by URL origin instead of host ([32b6270](https://github.com/maccuaa/vite-plugin-csp/commit/32b62706a34cab2fb7b51f5c08f097963b484a02))
* skip SRI hash for remote assets when the fetch response is not ok ([68223e6](https://github.com/maccuaa/vite-plugin-csp/commit/68223e6ba5075ec198f758c970f56c31e60da19f))

## [2.1.3](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.1.2...vite-plugin-bun-csp-v2.1.3) (2026-08-24)


### Bug Fixes

* update HTMLRewriter usage to handle async responses correctly caused by Bun 1.4 upgrade ([62e174d](https://github.com/maccuaa/vite-plugin-csp/commit/62e174d72feef1164ae1a597e04ca2706e1c74b7))

## [2.1.2](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.1.1...vite-plugin-bun-csp-v2.1.2) (2026-07-06)


### Bug Fixes

* add compilerOptions to tsconfig for shared paths in cli-bun and vite-bun ([53784cd](https://github.com/maccuaa/vite-plugin-csp/commit/53784cdf04f0d5482ee95e7246ea57229b4cce08))
* disable a11y rules and improve CSP meta tag check ([9d935e5](https://github.com/maccuaa/vite-plugin-csp/commit/9d935e54eba0afa2ea15b12a781016793ba654f0))

## [2.1.1](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.1.0...vite-plugin-bun-csp-v2.1.1) (2025-09-20)


### Bug Fixes

* conditionally add style-src hashes to CSP if 'unsafe-inline' is absent. fixes [#119](https://github.com/maccuaa/vite-plugin-csp/issues/119) ([f644678](https://github.com/maccuaa/vite-plugin-csp/commit/f6446780539f42e5775818d39e925ee85bafb06f))

## [2.1.0](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v2.0.0...vite-plugin-bun-csp-v2.1.0) (2025-07-08)


### Features

* **deps:** add support for vite v7 ([#88](https://github.com/maccuaa/vite-plugin-csp/issues/88)) ([db3afa2](https://github.com/maccuaa/vite-plugin-csp/commit/db3afa20110023592c5780fbf42f11cf6ab93753))

## [2.0.0](https://github.com/maccuaa/vite-plugin-csp/compare/vite-plugin-bun-csp-v1.0.1...vite-plugin-bun-csp-v2.0.0) (2025-06-23)


### ⚠ BREAKING CHANGES

* an empty CSP meta tag must be included in your index.html

### Features

* add cli package ([#28](https://github.com/maccuaa/vite-plugin-csp/issues/28)) ([0f5cfdb](https://github.com/maccuaa/vite-plugin-csp/commit/0f5cfdba1845b032ed6cdc6c3ea4cbbb605c93a4))


### Bug Fixes

* automate type generation ([0cd4a91](https://github.com/maccuaa/vite-plugin-csp/commit/0cd4a91555267f537ba7408fcc070c33545045f0))
* use generated types ([d7e7e4f](https://github.com/maccuaa/vite-plugin-csp/commit/d7e7e4fc35ce0c58c731008040d178a7e462e596))

## [1.0.1](https://github.com/maccuaa/vite-plugin-csp/compare/v1.0.0...v1.0.1) (2025-06-20)


### Bug Fixes

* automate type generation ([0cd4a91](https://github.com/maccuaa/vite-plugin-csp/commit/0cd4a91555267f537ba7408fcc070c33545045f0))

## 1.0.0 (2025-06-13)


### ⚠ BREAKING CHANGES

* an empty CSP meta tag must be included in your index.html

### Features

* add cli package ([#28](https://github.com/maccuaa/vite-plugin-csp/issues/28)) ([0f5cfdb](https://github.com/maccuaa/vite-plugin-csp/commit/0f5cfdba1845b032ed6cdc6c3ea4cbbb605c93a4))
