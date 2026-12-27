# Changelog

All notable changes to this project are documented in this file.

## [1.1.1] - 2026-12-27

### Fixed

- Read-only review cards for settled questions no longer trigger the chime.
- Chime playback no longer throws after the plugin is disposed while an audio context is resuming.
- Deduplication no longer evicts currently pending interactions when more than 100 are retained, and keys are serialized to avoid delimiter collisions.
- README installation instructions now use the available GitHub path; the package is not yet published on npm.

## [1.1.0] - 2026-12-27

### Added

- Plays the chime for user questions and other pending interactions, not only tool-approval requests.

### Changed

- Updated the plugin title to **Interaction prompt sound** (**交互提示音**) and refreshed the descriptions and README for all interaction kinds.

## [1.0.0] - 2026-12-27

### Added

- Initial release: a two-note Web Audio chime for new tool-approval requests.
