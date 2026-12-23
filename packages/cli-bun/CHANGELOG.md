# Changelog

## [2.3.0](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.2.1...csp-bun-cli-v2.3.0) (2026-12-23)


### Features

* generate type declarations with Bun.build's dts option ([d1dfe76](https://github.com/maccuaa/vite-plugin-csp/commit/d1dfe7602d22da779689ce11a65a0705a8c6d94c))

## [2.2.1](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.2.0...csp-bun-cli-v2.2.1) (2026-11-02)


### Bug Fixes

* compute each page's CSP from its own copy of the policy ([b6ae59a](https://github.com/maccuaa/vite-plugin-csp/commit/b6ae59af3da76671c08123e1ed6981060ce8f301))
* document sha384 as the default hash algorithm ([55fc459](https://github.com/maccuaa/vite-plugin-csp/commit/55fc45928baa34a640f8217d061f506f5ff8b14f))
* keep 'self' in the style-src and font-src the plugin creates ([a1d8922](https://github.com/maccuaa/vite-plugin-csp/commit/a1d8922c8f755eee87f7e322009bf345d16af1a2))

## [2.2.0](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.1.0...csp-bun-cli-v2.2.0) (2026-08-25)


### Features

* **cli:** add --pattern flag for customizing HTML file discovery ([9ef8cf9](https://github.com/maccuaa/vite-plugin-csp/commit/9ef8cf937599db749764c497f3b729ce0dc1dbdc)), closes [#27](https://github.com/maccuaa/vite-plugin-csp/issues/27)

## [2.1.0](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.0.4...csp-bun-cli-v2.1.0) (2026-08-24)


### Features

* support multi-page apps in vite plugin and CLI ([88f2b53](https://github.com/maccuaa/vite-plugin-csp/commit/88f2b538e9d72250d7f5a2827c9147b63f949347))


### Bug Fixes

* add friendly error handling around CLI config loading and execution ([f586741](https://github.com/maccuaa/vite-plugin-csp/commit/f5867418be6bfbb412608616b6a49a0318780636))
* dedupe stylesheet origins by URL origin instead of host ([32b6270](https://github.com/maccuaa/vite-plugin-csp/commit/32b62706a34cab2fb7b51f5c08f097963b484a02))
* skip SRI hash for remote assets when the fetch response is not ok ([68223e6](https://github.com/maccuaa/vite-plugin-csp/commit/68223e6ba5075ec198f758c970f56c31e60da19f))

## [2.0.4](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.0.3...csp-bun-cli-v2.0.4) (2026-08-24)


### Bug Fixes

* update HTMLRewriter usage to handle async responses correctly caused by Bun 1.4 upgrade ([62e174d](https://github.com/maccuaa/vite-plugin-csp/commit/62e174d72feef1164ae1a597e04ca2706e1c74b7))

## [2.0.3](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.0.2...csp-bun-cli-v2.0.3) (2026-07-06)


### Bug Fixes

* add compilerOptions to tsconfig for shared paths in cli-bun and vite-bun ([53784cd](https://github.com/maccuaa/vite-plugin-csp/commit/53784cdf04f0d5482ee95e7246ea57229b4cce08))
* disable a11y rules and improve CSP meta tag check ([9d935e5](https://github.com/maccuaa/vite-plugin-csp/commit/9d935e54eba0afa2ea15b12a781016793ba654f0))

## [2.0.2](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.0.1...csp-bun-cli-v2.0.2) (2025-09-20)


### Bug Fixes

* conditionally add style-src hashes to CSP if 'unsafe-inline' is absent. fixes [#119](https://github.com/maccuaa/vite-plugin-csp/issues/119) ([f644678](https://github.com/maccuaa/vite-plugin-csp/commit/f6446780539f42e5775818d39e925ee85bafb06f))

## [2.0.1](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v2.0.0...csp-bun-cli-v2.0.1) (2025-07-08)


### Bug Fixes

* fix README ([c615218](https://github.com/maccuaa/vite-plugin-csp/commit/c61521860ecb791425c75da6ea6799d5b5c6230d))
* make directory option optional ([971e4b2](https://github.com/maccuaa/vite-plugin-csp/commit/971e4b2c686f9b68b2a80223f0f043f500a6e8ad))

## [2.0.0](https://github.com/maccuaa/vite-plugin-csp/compare/csp-bun-cli-v1.1.0...csp-bun-cli-v2.0.0) (2025-06-23)


### ⚠ BREAKING CHANGES

* an empty CSP meta tag must be included in your index.html

### Features

* add cli package ([#28](https://github.com/maccuaa/vite-plugin-csp/issues/28)) ([0f5cfdb](https://github.com/maccuaa/vite-plugin-csp/commit/0f5cfdba1845b032ed6cdc6c3ea4cbbb605c93a4))
* remove commander dependency. fix tests ([e593683](https://github.com/maccuaa/vite-plugin-csp/commit/e59368362bc87ee585786f8dc01bdaff54078477))


### Bug Fixes

* **deps:** update dependency @commander-js/extra-typings to v14 ([#74](https://github.com/maccuaa/vite-plugin-csp/issues/74)) ([1fd20ec](https://github.com/maccuaa/vite-plugin-csp/commit/1fd20ecda7ba4eb27fe5ed9332372106cc5318c2))
* **deps:** update dependency commander to v14 ([#73](https://github.com/maccuaa/vite-plugin-csp/issues/73)) ([6f8c5ad](https://github.com/maccuaa/vite-plugin-csp/commit/6f8c5adcbf6b2bbea6eff9bc6c78299f27aecc70))
* fix base path handling ([633fde9](https://github.com/maccuaa/vite-plugin-csp/commit/633fde9282bc9b4f16bde4cfed595d0b2b3ca17b))
* fix CLI config resolving ([184d05d](https://github.com/maccuaa/vite-plugin-csp/commit/184d05d01bd6b182f5337b12eb3d6feec52b7ace))
* use generated types ([d7e7e4f](https://github.com/maccuaa/vite-plugin-csp/commit/d7e7e4fc35ce0c58c731008040d178a7e462e596))

## [1.1.0](https://github.com/maccuaa/vite-plugin-csp/compare/v1.0.0...v1.1.0) (2025-06-20)


### Features

* remove commander dependency. fix tests ([e593683](https://github.com/maccuaa/vite-plugin-csp/commit/e59368362bc87ee585786f8dc01bdaff54078477))


### Bug Fixes

* fix CLI config resolving ([184d05d](https://github.com/maccuaa/vite-plugin-csp/commit/184d05d01bd6b182f5337b12eb3d6feec52b7ace))

## 1.0.0 (2025-06-13)


### ⚠ BREAKING CHANGES

* an empty CSP meta tag must be included in your index.html

### Features

* add cli package ([#28](https://github.com/maccuaa/vite-plugin-csp/issues/28)) ([0f5cfdb](https://github.com/maccuaa/vite-plugin-csp/commit/0f5cfdba1845b032ed6cdc6c3ea4cbbb605c93a4))


### Bug Fixes

* **deps:** update dependency @commander-js/extra-typings to v14 ([#74](https://github.com/maccuaa/vite-plugin-csp/issues/74)) ([1fd20ec](https://github.com/maccuaa/vite-plugin-csp/commit/1fd20ecda7ba4eb27fe5ed9332372106cc5318c2))
* **deps:** update dependency commander to v14 ([#73](https://github.com/maccuaa/vite-plugin-csp/issues/73)) ([6f8c5ad](https://github.com/maccuaa/vite-plugin-csp/commit/6f8c5adcbf6b2bbea6eff9bc6c78299f27aecc70))
* fix base path handling ([633fde9](https://github.com/maccuaa/vite-plugin-csp/commit/633fde9282bc9b4f16bde4cfed595d0b2b3ca17b))
