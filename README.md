# Cartoon Studio 2

Standalone backup of the Cartoon/Sitcom production system from Western Wildlife
Studio. This repository contains the `cartoon_studio` Python engine, THE GOOD
SIDE series bible and production manifests, Sitcom Studio 2.0 UI, Electron
entrypoints, Remotion composition, and automated tests.

This checkout is a standalone Cartoon Studio product. Its Windows entrypoint
is `desktop/main-good-side.mjs`, its package identity is `Cartoon Studio`, and
the desktop shell exposes only the sitcom workspace; the wildlife program and
its separate repository are not part of this product surface.

## Scope

- `cartoon_studio/` — Python animation, audio, art direction, and supervisor
  modules.
- `THE_GOOD_SIDE/` — canon, characters, scripts, storyboards, backgrounds,
  subtitles, lip-sync cues, and QC manifests.
- `src/app/obsidian-studio.*` — Sitcom Studio 2.0 interface.
- `src/lib/*sitcom*`, `good-side*`, `hybrid-director.mjs` — production logic.
- `src/video/sitcom.jsx` and `src/video/kids/` — Remotion compositions.
- `desktop/main-good-side.mjs` and related desktop files — Windows product
  entrypoint.

Generated MP4 exports and build caches are intentionally excluded from this
GitHub backup. They are reproducible artifacts and GitHub rejects files over
100 MB. The original local exports remain on the production computer.

## Local validation

From the parent WesternWildlifeStudio checkout, run the sitcom tests and the
episode generator using the existing package scripts. Keep API keys in local
environment settings; never commit secrets.

