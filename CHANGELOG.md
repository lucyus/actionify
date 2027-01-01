## [0.22.1](https://github.com/lucyus/actionify/compare/v0.22.0...v0.22.1) (2027-01-01)

### Miscellaneous Chores

* **license:** update copyright year to 2027 ([e5d7567](https://github.com/lucyus/actionify/commit/e5d75677b1cacdd3208031cf180ca3e104590f3b))
## [0.22.0](https://github.com/lucyus/actionify/compare/v0.21.1...v0.22.0) (2026-12-27)

### ⚠ BREAKING CHANGES

* **@core/controllers:** removing a directory no longer throws. It permanently removes
the directory and its contents. Use { recursive: false } to only remove empty
directories.
* **@core/controllers:** the second argument is now a 'FsCreateOptions' object, so
create(path, true) becomes create(path, { isDirectory: true }). Missing parent
directories are created by default, and creating an existing directory no
longer throws.

### Features

* **@core/controllers:** add 'Actionify.filesystem.copy()' ([fb76feb](https://github.com/lucyus/actionify/commit/fb76feb702b22b2ffd73ecf1cb98bbea89e7cca1))
* **@core/controllers:** add 'Actionify.filesystem.delete()' as an alias of 'remove()' ([3608c9d](https://github.com/lucyus/actionify/commit/3608c9dfba96faf467fbc6dd2223b4d1cd3dc7f4))
* **@core/controllers:** add 'Actionify.filesystem.list()' ([046ae61](https://github.com/lucyus/actionify/commit/046ae615c4ac8f6467afa6afae8f9b728d07de45))
* **@core/controllers:** add 'Actionify.filesystem.move()' ([ed7c914](https://github.com/lucyus/actionify/commit/ed7c914e29423507dbef9fe8532754e5fc2f7af0))
* **@core/controllers:** take an options object in 'Actionify.filesystem.create()' and create missing parent directories ([095acff](https://github.com/lucyus/actionify/commit/095acff443d59f9face6a764ab3bc8b03fcbdfd5))
* **@core/types:** add 'FsCopyOptions' type ([3a821a7](https://github.com/lucyus/actionify/commit/3a821a7d605f7d98ea1cdf7898622fb33cefb69b))
* **@core/types:** add 'FsCreateOptions' type ([b63ed2f](https://github.com/lucyus/actionify/commit/b63ed2ff00c6c5813cd63a04d80cf85d830a0248))
* **@core/types:** add 'FsListOptions' and 'FsListEntry' types ([6891012](https://github.com/lucyus/actionify/commit/6891012108567aebe1824c5939a6afba67649c1a))
* **@core/types:** add 'FsMoveOptions' type ([7adc328](https://github.com/lucyus/actionify/commit/7adc328f615f21e40c603a6b5c5ae7fb08eeab0f))
* **@core/types:** add 'FsRemoveOptions' type ([28cf99f](https://github.com/lucyus/actionify/commit/28cf99faac94f49fd86e7fd84cc037709981b2c1))

### Bug Fixes

* **@config:** propagate the exit code in the 'execute' script ([58c1593](https://github.com/lucyus/actionify/commit/58c1593bfd971167896388a98b13aef30ee2203a))
* **@core/controllers:** delete directories with 'Actionify.filesystem.remove()' ([177a5e8](https://github.com/lucyus/actionify/commit/177a5e881546c41a133d7b286ea4a3cbbedeb007))
* **@core/controllers:** keep links as links in 'Actionify.filesystem.copy()' ([5b122c3](https://github.com/lucyus/actionify/commit/5b122c3f8afbd27d353267dad5fa90e94f2b082c))

### Documentation

* **@docs/filesystem:** specify 'Actionify.filesystem.copy()' usage ([1a89e25](https://github.com/lucyus/actionify/commit/1a89e256e8bb4ffc1843934e2ca45a61dec8da98))
* **@docs/filesystem:** specify 'Actionify.filesystem.create()' options usage ([e5b0023](https://github.com/lucyus/actionify/commit/e5b0023a31772af4a705bbac8cb62a83e4165767))
* **@docs/filesystem:** specify 'Actionify.filesystem.delete()' usage ([905fa88](https://github.com/lucyus/actionify/commit/905fa8887e3df6aa90fe95c38f6b743cf9af730b))
* **@docs/filesystem:** specify 'Actionify.filesystem.list()' usage ([00d5a19](https://github.com/lucyus/actionify/commit/00d5a1914742d563b768c56c1a337fa5f9cae6ed))
* **@docs/filesystem:** specify 'Actionify.filesystem.move()' usage ([0476990](https://github.com/lucyus/actionify/commit/04769900d619e48593183545b1b7299f15afe2b9))
* **@docs/filesystem:** specify 'recursive' option usage of 'Actionify.filesystem.remove()' ([26778a3](https://github.com/lucyus/actionify/commit/26778a3c0c463052ad709aa8dfeb8c3ade682703))
* **@docs/filesystem:** specify link handling of 'Actionify.filesystem.copy()' ([fb89348](https://github.com/lucyus/actionify/commit/fb89348721c31d88d8969b6fc71e5fe2a7f0c144))
## [0.21.1](https://github.com/lucyus/actionify/compare/v0.21.0...v0.21.1) (2026-12-05)

### Documentation

* **@config:** mention Linux support in package description ([54f955a](https://github.com/lucyus/actionify/commit/54f955a08f29f0c4002fa004be795c0c2351f59d))
## [0.21.0](https://github.com/lucyus/actionify/compare/v0.20.0...v0.21.0) (2026-11-05)

### ⚠ BREAKING CHANGES

* **@core/controllers:** the restarted process no longer shares the parent's
stdio, so its console output is discarded.

### Features

* **@core/controllers:** add 'stdio' option to 'Actionify.restart()' ([a4e43f8](https://github.com/lucyus/actionify/commit/a4e43f81e4b31e4fbcd8831a45556f3daafd6180))
* **@core/types:** add 'RestartOptions' type ([e590d32](https://github.com/lucyus/actionify/commit/e590d32c1c69f0071f0b962d4e32401cbca7afd8))

### Bug Fixes

* **@core/controllers:** ignore stdio when restarting the process with 'Actionify.restart()' ([881e1e1](https://github.com/lucyus/actionify/commit/881e1e116aeeeb8400b9e9c86aa1f21802bfb9b2))

### Documentation

* **@docs/lifecycle:** specify 'stdio' option usage of 'Actionify.restart()' ([65f474d](https://github.com/lucyus/actionify/commit/65f474d26420160f96ff37833409e19bf8402dcd))
## [0.20.0](https://github.com/lucyus/actionify/compare/v0.19.2...v0.20.0) (2026-11-01)

### Features

* **@core/controllers:** add 'Actionify.input.down()' for keys and mouse buttons ([7d9acef](https://github.com/lucyus/actionify/commit/7d9acef727fd43e345ba6523bd5040aa344ddb4b))
* **@core/controllers:** add 'Actionify.input.tap()' for keys and mouse buttons ([acd698c](https://github.com/lucyus/actionify/commit/acd698c0b7c6315e2018341ce5486d15ef9feae5))
* **@core/controllers:** add 'Actionify.input.up()' for keys and mouse buttons ([a86ae5e](https://github.com/lucyus/actionify/commit/a86ae5e6b3f5bd19e861a01c613df7044c9582f3))

### Documentation

* **@docs/input:** specify 'Actionify.input.down()' usage ([6f9db6f](https://github.com/lucyus/actionify/commit/6f9db6fc66d54aa27d07e286658b6b6e6ed0a062))
* **@docs/input:** specify 'Actionify.input.tap()' usage ([cfcb015](https://github.com/lucyus/actionify/commit/cfcb015bace01874b0506cc85d84eb774de68abb))
* **@docs/input:** specify 'Actionify.input.up()' usage ([43655d9](https://github.com/lucyus/actionify/commit/43655d9ed54ea0fa90c49bb834c9096063526688))
* **@docs:** add input event simulation to features table of contents ([c519bc5](https://github.com/lucyus/actionify/commit/c519bc5c550af3910f94c9e6848807ae8f8f5716))
* **@docs:** align heading numbering with README table of contents ([717b1ff](https://github.com/lucyus/actionify/commit/717b1ffb4e3d43b7947349a07f89196fbcf14a71))
* **@docs:** fix events listener 'stop()' link text to 'off()' ([b805783](https://github.com/lucyus/actionify/commit/b805783809c0be928d84e60839dbaf7cec810341))
* **@docs:** move input event simulation to section 1 ([423bc21](https://github.com/lucyus/actionify/commit/423bc2106593dcf8702ecbe4ff4df85ad114077f))
## [0.19.2](https://github.com/lucyus/actionify/compare/v0.19.1...v0.19.2) (2026-11-01)

### Bug Fixes

* **@addon/windows:** keep keyboard key down/up suppression paired ([a29e5b1](https://github.com/lucyus/actionify/commit/a29e5b17f28f5f7a0e1d8a3c0eaf7a9be4c7afdb))
* **@addon/windows:** keep mouse button down/up suppression paired ([e763bc1](https://github.com/lucyus/actionify/commit/e763bc1c3bfc4f4bcfcdec80a055432bb442a95e))

### Documentation

* **@docs:** document Linux suppression limitations in keyboard and input docs ([b7c2b6f](https://github.com/lucyus/actionify/commit/b7c2b6ff7e150f5e7d96e3f4b6bf4bebb60f12cf))
## [0.19.1](https://github.com/lucyus/actionify/compare/v0.19.0...v0.19.1) (2026-11-01)

### Bug Fixes

* **@addon/windows:** re-add tray icon when explorer.exe restarts ([fd8709d](https://github.com/lucyus/actionify/commit/fd8709d69e84384809d88e4a072ff63189f4d669))
## [0.19.0](https://github.com/lucyus/actionify/compare/v0.18.2...v0.19.0) (2026-09-13)

### ⚠ BREAKING CHANGES

* **@core:** compress input recorder files by default

### Features

* **@core/controllers:** add GZIP decompression support for input replays ([c295432](https://github.com/lucyus/actionify/commit/c295432d23fcb734632bd9fab64330eb89275459))
* **@core/controllers:** add GZIP detection to filesystem::isCompressed ([1301e1d](https://github.com/lucyus/actionify/commit/1301e1d013776e9329d467617bf29449c8b3dd6d))
* **@core/controllers:** add GZIP support to filesystem read/write streams ([acf6b34](https://github.com/lucyus/actionify/commit/acf6b34447233352618e7dd4dd77310fbd918604))
* **@core:** add GZIP compression support for input recorders ([5b460ad](https://github.com/lucyus/actionify/commit/5b460ad89359c81695d136cef9eb7580b123b2f8))
* **@core:** compress input recorder files by default ([9aff948](https://github.com/lucyus/actionify/commit/9aff948204a769ad2d6caa858178bff4616d7f2c))

### Documentation

* **@docs/filesystem:** specify compressed file check usage ([19ec39b](https://github.com/lucyus/actionify/commit/19ec39b467718bed2b39a8051e4c0f0271871ef5))
* **@docs/filesystem:** specify write stream compression usage ([cfbec24](https://github.com/lucyus/actionify/commit/cfbec24f412b7ad395c7a8d9b669fe3eda8a8753))
* **@docs/input:** specify input record file compression usage ([56fbc92](https://github.com/lucyus/actionify/commit/56fbc92e1f5e0651d1f395e8e16e6a8de4f0fe53))
* **@docs/keyboard:** specify keyboard record file compression usage ([4fc7e39](https://github.com/lucyus/actionify/commit/4fc7e3989635468b44dc9d341c8057e04700d7aa))
* **@docs/mouse:** specify mouse record file compression usage ([2274552](https://github.com/lucyus/actionify/commit/22745521a45ac46eef6800f1b9a798b3a786dcfb))

### Code Refactoring

* **@core/controllers:** use Writable streams for recorder scopes ([7a081f1](https://github.com/lucyus/actionify/commit/7a081f1fdbad825bac2e08c3950daa708113efcd))
## [0.18.2](https://github.com/lucyus/actionify/compare/v0.18.1...v0.18.2) (2026-07-16)

### Bug Fixes

* **@cli:** remove unsafe shell usage from child processes ([d5fa1f4](https://github.com/lucyus/actionify/commit/d5fa1f456464a0f4caed1712fe5b8df1da82add6))
* **@config:** remove unsafe shell usage from child processes ([3d6ceae](https://github.com/lucyus/actionify/commit/3d6ceae33ae4ac2eeefdb31dc1b36ec8dfda3c09))
## [0.18.1](https://github.com/lucyus/actionify/compare/v0.18.0...v0.18.1) (2026-07-14)

### Miscellaneous Chores

* **@config:** prevent npm from automatically building node-gyp module ([545f4f0](https://github.com/lucyus/actionify/commit/545f4f0c52b4a82cf2aaa984d417959efec7c8bf))
## [0.18.0](https://github.com/lucyus/actionify/compare/v0.17.4...v0.18.0) (2026-07-13)

### ⚠ BREAKING CHANGES

* **@core/controllers:** use mouse scroll counts instead of wheel deltas
* **@config:** the native addon is no longer included in the npm
package tarball and is no longer available immediately after npm install.
* **@core/controllers:** replace Windows SAPI TTS with cross-platform sherpa-onnx
* **@addon:** replace Windows SAPI TTS with cross-platform sherpa-onnx
* **@core/controllers:** replace Windows MCI audio with cross-platform miniaudio
* **@addon:** replace Windows MCI audio with cross-platform miniaudio
* **@core/controllers:** replace Windows OCR with cross-platform Tesseract OCR
* **@addon/windows:** replace Windows OCR with cross-platform Tesseract OCR

### Features

* **@addon/windows:** add utilities and filesystem path helpers ([564bb89](https://github.com/lucyus/actionify/commit/564bb890b13c4a97a947e2b4616e8972be3505e0))
* **@addon/windows:** replace Windows OCR with cross-platform Tesseract OCR ([1db09f5](https://github.com/lucyus/actionify/commit/1db09f55d556a3bd66d34cf8fa8f02575878b72f))
* **@addon:** replace Windows MCI audio with cross-platform miniaudio ([42977e2](https://github.com/lucyus/actionify/commit/42977e222efa1ae0333321a780ddd1e5ece89e57))
* **@addon:** replace Windows SAPI TTS with cross-platform sherpa-onnx ([857591b](https://github.com/lucyus/actionify/commit/857591badf1c7b36eff924a84362ecdc384ce2c2))
* **@config:** move native addon installation to postinstall command ([93517e9](https://github.com/lucyus/actionify/commit/93517e9aca4b8a5dcdf96a08291e9bc1be2365fd))
* **@core/controllers:** replace Windows MCI audio with cross-platform miniaudio ([e10a12c](https://github.com/lucyus/actionify/commit/e10a12c38ef54416e038131ae2d7555660dc70ac))
* **@core/controllers:** replace Windows OCR with cross-platform Tesseract OCR ([aeae383](https://github.com/lucyus/actionify/commit/aeae38357c4897123eff22bbe7fe82bfdb11cbc7))
* **@core/controllers:** replace Windows SAPI TTS with cross-platform sherpa-onnx ([24cffd3](https://github.com/lucyus/actionify/commit/24cffd3dc136e073f68eaf7ed9b48c2e839723a1))
* **@core/controllers:** use mouse scroll counts instead of wheel deltas ([98d92f2](https://github.com/lucyus/actionify/commit/98d92f248194cf306996f39c922a91b6320896e5))
* **global:** add  CLI ([a0dea5e](https://github.com/lucyus/actionify/commit/a0dea5ed423400a0a277886de61bd91df5ea946d))
* **global:** add Linux native addon implementation ([56a6052](https://github.com/lucyus/actionify/commit/56a60526fce72bf1420cf04d0f05013c8255dce2))

### Bug Fixes

* **@addon/declarations:** correct 'getPixelColorsFromImage()' TypeScript return type declaration ([dacc991](https://github.com/lucyus/actionify/commit/dacc991249981ab7a490b140fd9f73efc5040036))
* **@addon:** return opaque alpha for 'screen.pixel.color()' ([6b0cb87](https://github.com/lucyus/actionify/commit/6b0cb87f9e3ba4da8b6f0973cb085acee024440e))

### Documentation

* **@config:** add sound keyword to package metadata ([7560845](https://github.com/lucyus/actionify/commit/75608456adeda753b57af3f62ca7b93de92f46c5))
* **@config:** add TTS keyword to package metadata ([1ef4ca6](https://github.com/lucyus/actionify/commit/1ef4ca65b93f46cd85f5590e7fadf5edeca273b5))
* **@docs/ai:** update OCR language examples and CLI instructions ([276421d](https://github.com/lucyus/actionify/commit/276421d6406065f1c3473d7b62ecfb529b574a96))
* **@docs/mouse:** update mouse scroll API examples for scroll counts ([a9641b7](https://github.com/lucyus/actionify/commit/a9641b744b3ef0ca3094752fed480916f0ef9a7f))
* **@docs/sound:** update sound format support and parameter ranges ([af9fa3d](https://github.com/lucyus/actionify/commit/af9fa3d56a91d8bdc32c5fb3ac37e711a4012961))
* **@docs/sound:** update TTS examples and model management instructions ([a5ad2a0](https://github.com/lucyus/actionify/commit/a5ad2a0a444a4e10f7034ab258213315506280a7))
* **@docs:** add Linux platform support details ([aa284f2](https://github.com/lucyus/actionify/commit/aa284f28968a5ed4302db1b0c97d2a3ddaeddea4))
* **@docs:** add Linux screen coordinate documentation ([6a7ec6c](https://github.com/lucyus/actionify/commit/6a7ec6c7c69f04b06d8fd90ab6af7f912955374a))
* **@docs:** update contributing guide for Windows and Linux development environments ([8768a5e](https://github.com/lucyus/actionify/commit/8768a5e8af3f38f3f5d90b685c301229cfb9b3b0))
* **@docs:** update installation instructions for native addon setup ([456c23f](https://github.com/lucyus/actionify/commit/456c23fc96b7b2a40c0f90bc4f5a247e288a0cdd))

### Miscellaneous Chores

* **@config:** anchor ignored paths to repository root ([cc1de42](https://github.com/lucyus/actionify/commit/cc1de420903cb0184092f79ac0da244d2faa607f))
* **@config:** exclude Docker build files from published package ([824e0ab](https://github.com/lucyus/actionify/commit/824e0ab262aef43f82272f1df426ed540f836a9d))
* **@config:** prevent install-time build execution in published package ([1699347](https://github.com/lucyus/actionify/commit/16993470aa8b59e6cc34f8a3b1b6f4efaecdbd55))

### Code Refactoring

* **@addon:** improve native addon loading error message ([bb14c83](https://github.com/lucyus/actionify/commit/bb14c83413642338ef6e999aa0db0ed94f631cf6))
* **@addon:** replace platform-specific window handles with window IDs ([319512f](https://github.com/lucyus/actionify/commit/319512f065d7911f499a03ee3ebfec29ecf9a95e))
* **@config:** add dedicated TypeScript build and clean workflows ([b31a36b](https://github.com/lucyus/actionify/commit/b31a36b51f75d1c6ac73745d8f81140bf989d586))
* **@core:** replace platform-specific window handles with window IDs ([ea348dd](https://github.com/lucyus/actionify/commit/ea348ddee9099b4bc6da8e1cc708e511d7a56c78))
* **global:** rename Windows native addon entrypoint ([395638f](https://github.com/lucyus/actionify/commit/395638fe410b2c00d06e4b212a2d1907dd854571))

### Build System

* **@config:** add cross-platform native build configuration ([f329659](https://github.com/lucyus/actionify/commit/f329659286d44743b28270982f0490f43e9eb9a3))
* **@docker:** update Windows build container for cross-platform dependencies ([aeb11a8](https://github.com/lucyus/actionify/commit/aeb11a8b5ffb313a74c54e5ae8e78d15c8027595))
* **global:** add Linux build container ([99c261f](https://github.com/lucyus/actionify/commit/99c261f28ae89f097bdc86a898570d05dbb2061b))
* **global:** standardize Windows Docker workflows ([93e4aee](https://github.com/lucyus/actionify/commit/93e4aeee174396e73aaa46d8f9a08870d44c2907))
## [0.17.4](https://github.com/lucyus/actionify/compare/v0.17.3...v0.17.4) (2026-04-12)

### Miscellaneous Chores

* **global:** add GitHub issue templates ([6fffb5a](https://github.com/lucyus/actionify/commit/6fffb5aefd249e782d82d9af37260a98a6e1ac78))
## [0.17.3](https://github.com/lucyus/actionify/compare/v0.17.2...v0.17.3) (2026-04-11)

### Miscellaneous Chores

* **@npm:** exclude Dockerfile from published package ([71c1bf9](https://github.com/lucyus/actionify/commit/71c1bf97f262cdecb7e52d9b3b13ed1aac1b97ac))
## [0.17.2](https://github.com/lucyus/actionify/compare/v0.17.1...v0.17.2) (2026-04-11)

### Features

* **global:** add Docker-based Windows build setup and scripts ([ec19c13](https://github.com/lucyus/actionify/commit/ec19c131440b95c341302b1813288014c20c4575))

### Documentation

* **global:** add community guidelines ([1b7770c](https://github.com/lucyus/actionify/commit/1b7770c5fe487cf41523812d5d99b9ca32c98ed9))

### Build System

* **global:** link required system libraries via binding.gyp ([14f3a9b](https://github.com/lucyus/actionify/commit/14f3a9b3bcdf4170ee23d930c6914ec2b493bd90))
## [0.17.1](https://github.com/lucyus/actionify/compare/v0.17.0...v0.17.1) (2026-04-04)

### Features

* **@addon:** implement faster window lookup by id ([1c3a932](https://github.com/lucyus/actionify/commit/1c3a9329d71c4c8a3e7942836866adb425d85cd0))

### Performance Improvements

* **@core/controllers:** use getWindowById for faster window lookup ([4d0c943](https://github.com/lucyus/actionify/commit/4d0c943254d72d4c8a6709f886767d67a08c7e44))
## [0.17.0](https://github.com/lucyus/actionify/compare/v0.16.1...v0.17.0) (2026-02-28)

### Features

* **@addon:** add support for listening to window events ([f0085c9](https://github.com/lucyus/actionify/commit/f0085c928d227a7259b1f514ec20a8e92537a3fa))
* **@core:** add support for listening to window events ([96ffd58](https://github.com/lucyus/actionify/commit/96ffd58fb7a74a0e2be6e23b26181d686c0787a0))
* **@docs:** specify window event listeners usage ([dafaec4](https://github.com/lucyus/actionify/commit/dafaec4c99c8c180a48827ff898f1988348f00c6))

### Bug Fixes

* **@addon:** filter out special and non-focusable windows from 'window.list()' ([4fcf9ea](https://github.com/lucyus/actionify/commit/4fcf9eaa2b699801f97dd37e0333f9ed82c63588))
* **@core/controllers:** make window 'executableFile' search case-insensitive ([e26c28c](https://github.com/lucyus/actionify/commit/e26c28c6a0a9175869d8b4eb10f69af274cd5f80))

### Code Refactoring

* **@addon:** rename input event variables for better clarity ([7f2f8f6](https://github.com/lucyus/actionify/commit/7f2f8f684d60a9038cc770c33e3a333cd95d71e0))
* **@core/controllers:** rename input event variables for better clarity ([5994ac7](https://github.com/lucyus/actionify/commit/5994ac78518a56079f8552dd73e1b908589ce385))
## [0.16.1](https://github.com/lucyus/actionify/compare/v0.16.0...v0.16.1) (2026-02-21)

### Bug Fixes

* **@core:** prevent pending input events from being cancelled while a listener is running ([83909f9](https://github.com/lucyus/actionify/commit/83909f947991ed043dadd08316c3aa1c295d3bfc))
## [0.16.0](https://github.com/lucyus/actionify/compare/v0.15.2...v0.16.0) (2026-02-14)

### Features

* **@addon:** expose 'isInjected' to emitted input events ([8441c16](https://github.com/lucyus/actionify/commit/8441c16673794d5afff84f44987330f92c3ee869))
* **@core:** add 'ignoreInjected' option to filter injected input events ([d5e8eb3](https://github.com/lucyus/actionify/commit/d5e8eb3656b1e359c7052398560bcf5ec3eeb6a4))
* **@docs:** specify 'ignoreInjected' input events usage ([f0ad6bb](https://github.com/lucyus/actionify/commit/f0ad6bb096ed6b7681627b45b5eafad36dd9b0e9))
## [0.15.2](https://github.com/lucyus/actionify/compare/v0.15.1...v0.15.2) (2026-01-06)

### Miscellaneous Chores

* **license:** update copyright year to 2026 ([629bb97](https://github.com/lucyus/actionify/commit/629bb97a86bf8e238529c3b63e8119046541c72a))
## [0.15.1](https://github.com/lucyus/actionify/compare/v0.15.0...v0.15.1) (2025-11-30)

### Documentation

* **@docs/mouse:** clarify Windows support for extra mouse buttons ([0e9812e](https://github.com/lucyus/actionify/commit/0e9812e3cc5d454f1d320a50d839b54bdf736079))
## [0.15.0](https://github.com/lucyus/actionify/compare/v0.14.0...v0.15.0) (2025-11-30)

### Features

* **@addon:** add support for mouse extra buttons ([2d6b314](https://github.com/lucyus/actionify/commit/2d6b31432af977f3d3b3a2cca18ba31bc0bc0b99))
* **@core:** add support for mouse extra buttons ([cc2a41c](https://github.com/lucyus/actionify/commit/cc2a41c9ff4522df60c659dea0fb2f16b7614cbd))
* **@docs:** specify mouse extra buttons usage ([6b24da6](https://github.com/lucyus/actionify/commit/6b24da6d5d2bfd31aadb62140b15422ddd5afcd7))
## [0.14.0](https://github.com/lucyus/actionify/compare/v0.13.0...v0.14.0) (2025-10-05)

### Features

* **@addon:** implement Text-to-Speech (TTS) ([e88a65f](https://github.com/lucyus/actionify/commit/e88a65fb4566eb23d64c7ed162e9e4794ca949c6))
* **@core/controllers:** implement Text-to-Speech (TTS) ([5c44ef9](https://github.com/lucyus/actionify/commit/5c44ef9fe75818cee206513bbb065958a864dadb))
* **@docs:** specify Text-to-Speech usage ([acef9b3](https://github.com/lucyus/actionify/commit/acef9b30c133a068b639a90dc9d26af797f71f05))
## [0.13.0](https://github.com/lucyus/actionify/compare/v0.12.3...v0.13.0) (2025-07-12)

### Features

* **@core/controllers:** allow window method chaining ([9c3695b](https://github.com/lucyus/actionify/commit/9c3695b6a48a0d5039bb24c09725d29381366c53))
## [0.12.3](https://github.com/lucyus/actionify/compare/v0.12.2...v0.12.3) (2025-07-12)

### Code Refactoring

* **@core/types:** simplify InputEvent type handling ([9fdeb58](https://github.com/lucyus/actionify/commit/9fdeb58c54c9478abfd924050210f41f1a73c701))
## [0.12.2](https://github.com/lucyus/actionify/compare/v0.12.1...v0.12.2) (2025-07-10)

### Documentation

* **@core:** add missing JSDoc for some exposed types and class members ([369a21f](https://github.com/lucyus/actionify/commit/369a21ff880c9730e248fa08d8d39d6566019065))
## [0.12.1](https://github.com/lucyus/actionify/compare/v0.12.0...v0.12.1) (2025-07-07)

### Bug Fixes

* **@addon:** handle properly non-ASCII characters in C++ environment ([dd12a31](https://github.com/lucyus/actionify/commit/dd12a31f8033942658ea84ef5c12b49b8008051d))
* **@addon:** handle unsupported speed adjustment for certain audio formats ([781687d](https://github.com/lucyus/actionify/commit/781687df379c5c189c3d61351039b50231df7076))

### Documentation

* **@docs/sound:** specify behavior for audio formats without speed adjustment support ([f450db1](https://github.com/lucyus/actionify/commit/f450db1f0635ac12f0143fe9b695c711dc7f726a))
## [0.12.0](https://github.com/lucyus/actionify/compare/v0.11.0...v0.12.0) (2025-07-04)

### Features

* **@addon:** implement window screenshot ([a4153eb](https://github.com/lucyus/actionify/commit/a4153eb0e7b1139dd4e51f5ad620e4b4aea3b8f7))
* **@core/controllers:** implement window screenshot ([a7a8761](https://github.com/lucyus/actionify/commit/a7a87613cebc45ca17a42d35b887c6f95051d434))

### Documentation

* **@docs:** specify usage of window screenshot ([1cf0305](https://github.com/lucyus/actionify/commit/1cf0305f4bdb7b5970c5e7c236f9d1e1bfe2d293))
## [0.11.0](https://github.com/lucyus/actionify/compare/v0.10.1...v0.11.0) (2025-05-08)

### Features

* **@addon:** implement CRUD for tray icon menu items ([dafec03](https://github.com/lucyus/actionify/commit/dafec03e9d0f34b79406ff54672c2b5f094333bc))
* **@core/types:** add 'TrayIconMenuItemsOptions' type ([1e50c3d](https://github.com/lucyus/actionify/commit/1e50c3d0a44f98240043a8c404c6bf8e300bab42))
* **@core:** implement CRUD for tray icon menu items ([c043ccc](https://github.com/lucyus/actionify/commit/c043cccf35bc7258354f4c1fd7f2488a941bf405))

### Documentation

* **@docs:** specify CRUD usage of tray icon menu items ([64d561a](https://github.com/lucyus/actionify/commit/64d561ad3f0158ed8a8232785d7c7f5c0eb6a2c6))
## [0.10.1](https://github.com/lucyus/actionify/compare/v0.10.0...v0.10.1) (2025-05-03)

### Documentation

* **@docs/filesystem:** add 'fs.FSWatcher' reference for 'FilesystemController::watch' usage ([ccc99dd](https://github.com/lucyus/actionify/commit/ccc99dd786f56caa683ebdb694139df397d2bfa8))
* **@docs/filesystem:** add 'fs.WriteStream' reference for 'FilesystemController::appendStream' usage ([c799e57](https://github.com/lucyus/actionify/commit/c799e5775742c6164fcde6dd0a2b5b372bca2916))
## [0.10.0](https://github.com/lucyus/actionify/compare/v0.9.2...v0.10.0) (2025-05-03)

### Features

* **@addon:** implement screenshot image scaling ([fd5dd1f](https://github.com/lucyus/actionify/commit/fd5dd1fb6e3100b16f853ea0fd91154d35300710))
* **@core/controllers:** add 'FilesystemController::watch' ([160f996](https://github.com/lucyus/actionify/commit/160f996c9fc8cfabc21cc45cf76aee84007b977f))
* **@core/controllers:** implement 'FilesystemController::appendStream' ([68dfa96](https://github.com/lucyus/actionify/commit/68dfa9654c2182559a21947ccb0980fe844f5af0))
* **@core/controllers:** implement screenshot image scaling ([3c650d1](https://github.com/lucyus/actionify/commit/3c650d11ea509841fc454e677d1e7cf9cabf3b5f))

### Documentation

* **@docs/filesystem:** specify usage of 'FilesystemController::appendStream' ([3fc5a65](https://github.com/lucyus/actionify/commit/3fc5a65e153fe26a7405140da890f3d42292c2ef))
* **@docs/screen:** specify usage of screenshot image scaling ([613cde4](https://github.com/lucyus/actionify/commit/613cde427f1ecc946b91a2f190e0e2a85465a03f))
* **@docs:** specify usage of 'FilesystemController::watch' ([1d6ef2a](https://github.com/lucyus/actionify/commit/1d6ef2af66849f50ac8fd8149c890979e1dfd651))
## [0.9.2](https://github.com/lucyus/actionify/compare/v0.9.1...v0.9.2) (2025-04-12)

### Miscellaneous Chores

* **@config:** ensure version tags are pushed when running 'npm run release:*' ([3ba3c2e](https://github.com/lucyus/actionify/commit/3ba3c2ed18332817f38add95ad306bacdb819032))
## [0.9.1](https://github.com/lucyus/actionify/compare/v0.9.0...v0.9.1) (2025-04-12)

### Documentation

* **@changelog:** adjust release dates ([2d41008](https://github.com/lucyus/actionify/commit/2d41008d15c5bef0ecd2fba7a907bc8d0b354d97))

### Miscellaneous Chores

* **@config:** append latest version only to 'CHANGELOG.md' when using 'npm run changelog' ([3d962bf](https://github.com/lucyus/actionify/commit/3d962bf16ce55abea0b902400962a341b5ab5cd5))
* **@config:** specify explicitly git origin and branch in 'npm run release:*' commands ([105d9a7](https://github.com/lucyus/actionify/commit/105d9a7b4b26084423defde1825c385e871935de))
## [0.9.0](https://github.com/lucyus/actionify/compare/v0.8.2...v0.9.0) (2025-04-12)

### Bug Fixes

* **@addon:** ensure correct conversion of tray icon tooltip text on update ([f29dea9](https://github.com/lucyus/actionify/commit/f29dea9b05dfd86a2673b30281a36475feae75be))
* **@core:** prevent tray icon tooltip text from exceeding 127 characters ([f4bf8ad](https://github.com/lucyus/actionify/commit/f4bf8ad37d1ad94d55701acd45ec657e272d9c0b))

### Documentation

* **@docs:** update tray icon's icon and tooltip usage ([fad9f47](https://github.com/lucyus/actionify/commit/fad9f471549f7b194372356e24ced9658edda1c1))

### Miscellaneous Chores

* **@config:** enable automatic changelog generation ([69ad749](https://github.com/lucyus/actionify/commit/69ad7491fb8355ef3a7ae116869d1e5b605bc5fd))
* **@config:** enable automatic release commit and version tag generation ([1d14021](https://github.com/lucyus/actionify/commit/1d14021582a32a00be0ee0042e60d75370d6d4e8))

### Code Refactoring

* **@core:** simplify tray icon usage by flattening icon and tooltip handling ([4594c8e](https://github.com/lucyus/actionify/commit/4594c8ec3503428eccc553185c95727ea57dc6a3))
## [0.8.2](https://github.com/lucyus/actionify/compare/v0.8.1...v0.8.2) (2025-04-07)

### Bug Fixes

* **@core/services:** specify return type of 'InputEventService.mainListener' to resolve TypeScript type inference issue ([c3d7104](https://github.com/lucyus/actionify/commit/c3d7104fa79ff670401517eeb73700370322cc03))
## [0.8.1](https://github.com/lucyus/actionify/compare/v0.8.0...v0.8.1) (2025-04-07)

### Code Refactoring

* **@docs:** update Actionify example imports to match TypeScript export syntax ([a4491eb](https://github.com/lucyus/actionify/commit/a4491ebe1e6490fc96d747ef599cd2d380ba6937))
## [0.8.0](https://github.com/lucyus/actionify/compare/v0.7.0...v0.8.0) (2025-04-07)

### Code Refactoring

* **@addon:** relocate NAPI C++ files for better structure ([2224446](https://github.com/lucyus/actionify/commit/222444603852ad72291a568aea36bb2dd0439354))
* **@config:** relocate NAPI C++ files for better structure ([03ab817](https://github.com/lucyus/actionify/commit/03ab817ed128786d9212a1a6903767c56e2a5712))
* **@docs:** update broken links to reflect new TypeScript codebase folder structure ([1a1e05c](https://github.com/lucyus/actionify/commit/1a1e05cea13d4a24926c5167400a9102ad652e2b))
* **global:** restructure TypeScript codebase for better maintainability ([785703e](https://github.com/lucyus/actionify/commit/785703e479b9a554894218e6a73abb739fd562b9))
## [0.7.0](https://github.com/lucyus/actionify/compare/v0.6.0...v0.7.0) (2025-03-29)

### Features

* **@addon:** add monitor scale data to 'screen.list()' ([5edcaa9](https://github.com/lucyus/actionify/commit/5edcaa98fe5baeafc5588125197187e8d0442422))
* **@core:** add monitor scale data to 'screen.list()' ([f2a07a2](https://github.com/lucyus/actionify/commit/f2a07a215e7db17213f036d1b43a3d9a01fa4ea9))

### Bug Fixes

* **@addon:** update coordinate system to support DPI scaling ([78e9b01](https://github.com/lucyus/actionify/commit/78e9b01d42e13694d2c8fdc9a81b2cdeb823fa29))
* **@core:** update dynamically window data in 'window.list()' and 'window.get()' ([4e37ca4](https://github.com/lucyus/actionify/commit/4e37ca40614cff7e7e859cd999a0a19f64ca07d7))

### Code Refactoring

* **@core:** support multiple import methods ([e7b24d5](https://github.com/lucyus/actionify/commit/e7b24d5147cd87056681715b5cc477d95dbf1749))
## [0.6.0](https://github.com/lucyus/actionify/compare/v0.5.0...v0.6.0) (2025-03-07)

### Features

* **@addon:** implement System Tray Icon Manager ([b7733ce](https://github.com/lucyus/actionify/commit/b7733ce2ae23237aa0bda917a7d5a09dddb3ea78))
* **@assets:** add icons presets ([648cb4c](https://github.com/lucyus/actionify/commit/648cb4c43d2528eee9f8b9cf1fc8ecec9c728bd3))
* **@core:** implement System Tray Icon Manager ([8517edd](https://github.com/lucyus/actionify/commit/8517edde09962cb47a6c19fb2df6191cfb97adfd))
* **@docs:** add 'System Tray Manager' documentation ([511a2eb](https://github.com/lucyus/actionify/commit/511a2eba57c9002e21dc392e96e89fd3c171be5b))

### Miscellaneous Chores

* **global:** copy assets files in Typescript build directory ([5eaa592](https://github.com/lucyus/actionify/commit/5eaa5925b2936930826dc90d6e687f5050d25d39))
## [0.5.0](https://github.com/lucyus/actionify/compare/v0.4.0...v0.5.0) (2025-03-05)

### Features

* **@addon:** implement Sound Manager's audio playback ([89621e9](https://github.com/lucyus/actionify/commit/89621e9f95763a1b7ab8cfa117062df47edd1d99))
* **@core:** implement Sound Manager's audio playback ([ee6e6f7](https://github.com/lucyus/actionify/commit/ee6e6f7871379130bd5c6c3a6054d1501bb9e569))
* **@docs:** add 'Sound Manager' documentation ([5aa322a](https://github.com/lucyus/actionify/commit/5aa322acdeb7baa616ebc7e45f7d73a6751583dc))

### Code Refactoring

* **@core:** forward 'time.waitAsync()' callback return value ([56e0e54](https://github.com/lucyus/actionify/commit/56e0e54456b630e567464f27b0df8868210849e8))
* **@core:** remove leftover 'console.log()' ([dbeb6f8](https://github.com/lucyus/actionify/commit/dbeb6f8a936418198190d561d0dd9e7ca2e1046f))
* **@docs:** improve project description and 'README.md' introduction ([a112954](https://github.com/lucyus/actionify/commit/a112954209f5bfdb2c292811cc2b1f7b8d0f2d78))
## [0.4.0](https://github.com/lucyus/actionify/compare/v0.3.1...v0.4.0) (2025-02-11)

### Features

* **@addon:** add 'Color::alpha' ([9dc35b3](https://github.com/lucyus/actionify/commit/9dc35b38aa04781f2c2f54b871a2f78fe1d24450))
* **@addon:** implement Image Template Matching ([c80bf25](https://github.com/lucyus/actionify/commit/c80bf25ba2fd7f423722bef3c3c122af30ae42ea))
* **@core:** add 'Color::alpha' ([afaeeb5](https://github.com/lucyus/actionify/commit/afaeeb5cbe9c2911cbbec574970652c53ecf8e78))
* **@core:** implement Image Template Matching through 'ai.image().find()' ([f08d453](https://github.com/lucyus/actionify/commit/f08d4538dae8c48e8c09fcd1a679737b9e083f2d))
* **@docs:** specify usage of Image Template Matching through 'ai.image().find()' ([ab99b58](https://github.com/lucyus/actionify/commit/ab99b58c37383b44b3850c9b112c05f58a363202))
## [0.3.1](https://github.com/lucyus/actionify/compare/v0.3.0...v0.3.1) (2025-02-09)

### Bug Fixes

* **@core:** select and run recorders after listeners to prevent writing to closed write streams ([bb23a89](https://github.com/lucyus/actionify/commit/bb23a89d310bb54d0bc689b4536e75d427c9f3e9))

### Documentation

* **@config:** update 'package.json' description to match 'README.md' ([e1ef89a](https://github.com/lucyus/actionify/commit/e1ef89a1864de775c7befc408683bf80e0cf920c))
## [0.3.0](https://github.com/lucyus/actionify/compare/v0.2.0...v0.3.0) (2025-02-07)

### Features

* **@core:** implement optional delay and motion settings for 'window.move()' ([d6ec57d](https://github.com/lucyus/actionify/commit/d6ec57d2a55fceff3ce3b00415ece9d5d1d0f382))
* **@core:** implement optional delay and motion settings for 'window.resize()' ([40f1e21](https://github.com/lucyus/actionify/commit/40f1e214d346b307d47afe63f950565de665c202))
* **@core:** implement optional linear motion for 'mouse.scroll.down()' and 'mouse.scroll.up()' ([3fb7472](https://github.com/lucyus/actionify/commit/3fb7472314bc284991c38ac15cbecfc544894e23))
* **@core:** support custom predicates for 'Actionify.loop()' ([f182d99](https://github.com/lucyus/actionify/commit/f182d9919308af78690a61b6946bc46ed8afc8fe))
* **@docs:** specify 'window.move()' now triggers 'window.restore()' if the window is maximized just before moving ([e06d611](https://github.com/lucyus/actionify/commit/e06d611af5cb3298be6f53a04f0b2315b55ed69c))
* **@docs:** specify that motion steps can also be limited by delay ([5f7b202](https://github.com/lucyus/actionify/commit/5f7b20239a19f51cd960b2e428af95b18e46aa0e))
* **@docs:** specify usage of 'mouse.scroll.down()' and 'mouse.scroll.up()' optional linear motion setting ([99283a8](https://github.com/lucyus/actionify/commit/99283a8e7e2dc76345f90d7401ad1517328f41b2))
* **@docs:** specify usage of 'window.move()' optional delay and motion settings ([adb71a5](https://github.com/lucyus/actionify/commit/adb71a57619375fe8b0df0d38b5ce1cd88c74ff3))
* **@docs:** specify usage of 'window.resize()' optional delay and motion settings ([fc1bf97](https://github.com/lucyus/actionify/commit/fc1bf9760e80ee98f89d64acf9e2f74040b88076))
* **@docs:** specify usage of custom predicates for 'Actionify.loop()' ([3234712](https://github.com/lucyus/actionify/commit/32347129e6c833ad10feafc067e7f74c9d27c4ff))

### Bug Fixes

* **@addon:** compute correctly new windows positions and dimensions ([6bbf3bd](https://github.com/lucyus/actionify/commit/6bbf3bd3f85abec11c3f25c25e47aaafa84f1dd6))
* **@addon:** ignore window left border for 'window.move(x, y)' ([1a8c454](https://github.com/lucyus/actionify/commit/1a8c4544cbaceefacb6f1d6c72cd00bfdf06e543))
* **@core:** limit motion steps by delay to prevent time overshooting on large distances ([7b13134](https://github.com/lucyus/actionify/commit/7b13134976bd2800727942738b7eed9f25aec9d0))
* **@core:** refetch window coordinates in case of 'window.restore()' before 'window.move()' to ensure correct motion ([0a2ebb7](https://github.com/lucyus/actionify/commit/0a2ebb78e05f50968830172a06f472631bf2021f))
* **@core:** restore also a maximized window before 'window.move()' ([bac9c66](https://github.com/lucyus/actionify/commit/bac9c66ed17174adc3ddf6293f8ed39e3c6ce144))
* **@core:** restore also a maximized window before 'window.resize()' ([9db22b8](https://github.com/lucyus/actionify/commit/9db22b8c42e29e68f0a16a65513b499f801fcb40))
* **@docs:** correct mismatched descriptive comment ([e9f09c7](https://github.com/lucyus/actionify/commit/e9f09c7c4ef719096d47121ef28c7234751fb5fe))

### Code Refactoring

* **@core:** replace unnecessary 'let' with 'const' ([c10f850](https://github.com/lucyus/actionify/commit/c10f850d39494cdf6c9687936befb3791c2099ee))
## [0.2.0](https://github.com/lucyus/actionify/compare/v0.1.1...v0.2.0) (2025-02-03)

### Features

* **@addon:** add 'Event::isSuppressed' ([7538d72](https://github.com/lucyus/actionify/commit/7538d72816dae26e4fb459e803ce55e9fc3097b1))
* **@core:** add 'Event::isSuppressed' ([df90f26](https://github.com/lucyus/actionify/commit/df90f2627ebe88a8ad05f7e2656e7c6103a0a5aa))
* **@core:** implement optional delay for simulated inputs ([db4b1b9](https://github.com/lucyus/actionify/commit/db4b1b91d4784e4469471925b94b217a5b021df2))
* **@core:** implement optional speed control for input replays ([fa2fa2a](https://github.com/lucyus/actionify/commit/fa2fa2a15a2de97b25cd93c2ee72db4b229fb535))
* **@docs:** specify new uses of 'ListenerController' ([6144be4](https://github.com/lucyus/actionify/commit/6144be47ceed91ead7faf2b1cdb70a861d077a8b))
* **@docs:** specify usage of optional delay for simulated inputs ([deb0e31](https://github.com/lucyus/actionify/commit/deb0e31ddc29cc4f9d8c25ff5517f92ff43122b0))
* **@docs:** specify usage of optional speed control for input replays ([d7904d4](https://github.com/lucyus/actionify/commit/d7904d4558916ed18fb978f92390af5394885889))

### Bug Fixes

* **@addon:** ensure 'StartEventListener' waits for hooks to be set before proceeding ([49f0257](https://github.com/lucyus/actionify/commit/49f025710824368ac7b102c708befb0cf02dd14e))
* **@core:** prevent mouse motion when delay is zero ([42f238f](https://github.com/lucyus/actionify/commit/42f238fd5f4fb5393b32f0ffe3d7659b0c11d82e))

### Code Refactoring

* **@core:** implement 'ListenerController' and passes it to input listeners ([9c6f5ac](https://github.com/lucyus/actionify/commit/9c6f5acede4886e4ba25e7dc4b58b8e906694694))
## [0.1.1](https://github.com/lucyus/actionify/compare/v0.1.0...v0.1.1) (2025-02-01)

### Features

* **@core:** implement Lifecycle 'restart' and 'exit' functions ([58d2d3c](https://github.com/lucyus/actionify/commit/58d2d3c2acacabbd3a88ebe93ed73acc8ff9b1d8))
* **@core:** implement non-blocking loop utility function ([df43bc2](https://github.com/lucyus/actionify/commit/df43bc222d26421ef3740facf6f9da5e19842d85))
* **@docs:** add 'Lifecycle' documentation ([2db2cdd](https://github.com/lucyus/actionify/commit/2db2cdd01aab53b9d199071de7f754345f709a83))

### Bug Fixes

* **@config:** rename 'publish' script to 'deploy' to prevent conflicts with npm hooks ([b71699f](https://github.com/lucyus/actionify/commit/b71699fda6b9d81f11aab39625696dc02d06b153))
## [0.1.0](https://github.com/lucyus/actionify/compare/bffd4bb45da9c1424f06b69060caab93a2053bc2...v0.1.0) (2025-01-26)

### Features

* **global:** initialize project ([bffd4bb](https://github.com/lucyus/actionify/commit/bffd4bb45da9c1424f06b69060caab93a2053bc2))
