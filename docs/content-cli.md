# Content CLI Reference

## Purpose

`pnpm content` is the content pipeline CLI for this repository. It manages blog/project image assets (hashing, metadata, local publish copies, optional ImageKit upload) and translation links for MDX posts under `packages/content-data/contents/`.

## Installation / Invocation

Run from the repository root:

```sh
pnpm content <command> [flags]
```

Build the CLI first when working from source:

```sh
pnpm --filter @jerensl/content build
```

## Command Reference

The command sections below follow the authoritative `printHelp()` order and usage strings from `packages/content/src/cli.ts`.

### `sync`

**Purpose:** Hash local assets, write `meta.json`, and publish dev copies. Uploads changed assets to ImageKit when `IMAGEKIT_PRIVATE_KEY` is set.

**Usage (verbatim from `printHelp()`):**

```text
  content sync [--upload] [--offline] [--dry-run]
```

**Flags:**
- `--upload` — upload changed assets to ImageKit (requires `IMAGEKIT_PRIVATE_KEY`).
- `--offline` — skip remote upload/network work and keep local/dev behavior.
- `--dry-run` — compute/report without writing/uploading changes.

When replacing a post or shared image with another file using the same local
filename, run `pnpm content sync --upload`. The sync compares file hashes,
uploads changed contents to a new hash-versioned ImageKit path, and updates
`meta.json` to use that path. Upload remains opt-in; `--offline` suppresses it.

Custom image folders directly under
`packages/content-data/contents/images/` are also discovered recursively. For
example, `contents/images/about/team/profile.webp` is mirrored locally to
`apps/web-app/public/media/about/team/profile.webp` and, with `--upload`, sent
to the matching `/about/team` ImageKit folder. The built-in `blog`, `project`,
and `shared` folders retain their existing handling.

For the landing-page image, replace
`packages/content-data/contents/images/illustration-landing-page.webp`, then
run `pnpm content sync --upload` and rebuild/redeploy the static site. The
production image URL includes a content-hash query so the browser and service
worker do not keep displaying a cached copy at the unchanged filename.

**Example:**

```sh
pnpm content sync --upload
```

**Refusal / empty-state notes:**
- If there are no asset changes, sync still completes and reports counts.
- Upload is only attempted when configured (`IMAGEKIT_PRIVATE_KEY`); missing key means no remote upload.

### `check`

**Purpose:** Offline validation of frontmatter, stale meta, covers, inline images, and reciprocal translation links.

**Usage (verbatim from `printHelp()`):**

```text
  content check
```

**Flags:** none.

**Example:**

```sh
pnpm content check
```

**Refusal / empty-state notes:**
- Exits with code `1` when errors are found (`content check failed: ...`).
- Exits with code `0` when there are zero errors; warnings may still be printed and are advisory.

### `add`

**Purpose:** Copy an image into a post's asset folder and sync it.

**Usage (verbatim from `printHelp()`):**

```text
  content add <file> --post <slug> [--name cover] [--type blog] [--force] [--upload] [--offline]
```

**Flags:**
- `<file>` (positional, required) — source image path.
- `--post <slug>` (required) — bare post slug (never `blog/<slug>`).
- `--name <name>` — asset name (default behavior targets cover naming; e.g. `cover`).
- `--type blog|project` — content type (default: `blog`).
- `--force` — overwrite existing destination asset.
- `--upload` — upload changed image contents to ImageKit after copying.
- `--offline` — skip ImageKit upload; publish the local/dev copy.

**Example:**

```sh
pnpm content add ./hero.webp --post en-my-post --name cover --force --upload
```

**Refusal / empty-state notes:**
- Missing `<file>` or `--post` fails with the usage error.
- The command syncs after adding the asset and reports the destination path.

### `template`

**Purpose:** Create an unpublished project draft from a named Markdown template.

**Usage (verbatim from `printHelp()`):**

```text
  content template <template-name> <slug> [--title <title>] [--description <text>]
      [--role <role>] [--status <status>] [--repo-url <url>] [--dry-run]
```

The template name selects `packages/content/templates/<template-name>.md`.
For example, `content template project` reads `project.md`, and any additional
Markdown file in that folder can be selected by its filename (without `.md`).
Templates use the placeholders `{{title}}`, `{{description}}`, `{{role}}`,
`{{status}}`, `{{repo_url}}`, and `{{repository_url}}`.

The existing `content new project <slug>` command remains an alias for
`content template project <slug>`.

**Options:**
- `<template-name>` (positional, required) — Markdown file name under `packages/content/templates`, without `.md`.
- `<slug>` (positional, required) — lowercase letters, numbers, and single hyphens.
- `--title <title>` — project title (defaults to a title-cased version of the slug).
- `--description <text>` — project-card and SEO description (defaults to an empty string).
- `--role <role>` — your role on the project.
- `--status <status>` — project status.
- `--repo-url <url>` — project repository URL; must use `http` or `https`.
- `--dry-run` — report the destination without creating a file.

The generated MDX is unpublished and includes prompts for project context, engagement and scope, decisions, feedback, selected pull requests, outcomes, evidence, and further reading. Compensation and recognition prompts are optional; include only accurate, shareable information. The command refuses invalid slugs and existing project files.

Edit `packages/content/templates/project.md` to customize the current project
template, or add another `.md` template alongside it and select it by name.

**Example:**

```sh
pnpm content new project offline-reader \
  --title "Offline Reader" \
  --role "Project Owner" \
  --status "In Development" \
  --repo-url https://github.com/example/offline-reader
```

Or use the template command:

```sh
pnpm content template project offline-reader --title "Offline Reader"
```

### `migrate`

**Purpose:** One-time import of legacy covers/inline images into `contents/images`.

**Usage (verbatim from `printHelp()`):**

```text
  content migrate [--dry-run]
```

**Flags:**
- `--dry-run` — show planned migration actions without writing.

**Example:**

```sh
pnpm content migrate --dry-run
```

**Refusal / empty-state notes:**
- Reports restored/missing/inline items; missing sources fall back as reported by the command.

### `rename`

**Purpose:** Rename a post, its asset folder, translation links, and internal links.

**Usage (verbatim from `printHelp()`):**

```text
  content rename <old-slug> <new-slug> [--type blog] [--dry-run]
```

**Flags:**
- `<old-slug>` `<new-slug>` (positional, required) — bare slugs (never `blog/<slug>`).
- `--type blog|project` — content type (default: `blog`).
- `--dry-run` — preview changes without writing.

**Example:**

```sh
pnpm content rename en-old-post en-new-post --dry-run
```

**Refusal / empty-state notes:**
- Missing slug arguments fails with the usage error.
- Reports whether assets moved, how many translation files were touched, and how many links changed.

### `translate`

**Purpose:** Scaffold the missing language counterpart as an unpublished, translation-pending draft.

**Usage (verbatim from `printHelp()`):**

```text
  content translate <slug> [--dry-run]
```

**Flags:**
- `<slug>` (positional, required) — bare source slug (never `blog/<slug>`).
- `--dry-run` — preview scaffold without writing.

**Example:**

```sh
pnpm content translate en-my-post --dry-run
```

**Refusal / empty-state notes:**
- Refuses when a counterpart already exists, the source is standalone or translation-pending, or the target is unknown (as enforced by the command).
- Missing slug fails with the usage error.

### `where`

**Purpose:** Show a post's series position, ordered same-language siblings, tags and topic groups, and flag likely-typo tags.

**Usage (verbatim from `printHelp()`):**

```text
  content where <slug>
```

**Flags:**
- `<slug>` (positional, required) — bare slug (never `blog/<slug>`).

**Example:**

```sh
pnpm content where en-my-post
```

**Refusal / empty-state notes:**
- Missing slug fails with the usage error.
- Prints `series: none` when the post is not in a series.
- Prints `no likely typos` when no tag typo is suspected.

### `series`

**Purpose:** List every defined series with its localized names and per-language member counts, and report catalog problems.

**Usage (verbatim from `printHelp()`):**

```text
  content series
```

**Flags:** none.

**Example:**

```sh
pnpm content series
```

**Refusal / empty-state notes:**
- Takes no positionals; extra positionals fail with the usage error.
- Exits with code `1` when catalog/report errors are present.

### `link`

**Purpose:** Link two existing posts as reciprocal translations.

**Usage (verbatim from `printHelp()`):**

```text
  content link <slug> <target> [--dry-run]
```

**Flags:**
- `<slug>` `<target>` (positional, required) — bare slugs of two existing different-language posts (never `blog/<slug>`).
- `--dry-run` — preview link changes without writing.

**Example:**

```sh
pnpm content link en-my-post id-my-post --dry-run
```

**Refusal / empty-state notes:**
- Refuses unknown posts, same-language pairs, standalone posts, and posts already linked elsewhere (as enforced by the command).
- If already linked, prints `already linked` and exits successfully.
- Missing arguments fails with the usage error.

### `unlink`

**Purpose:** Remove the reciprocal translation link. With `--standalone`, also mark the post so the filename convention no longer derives a link.

**Usage (verbatim from `printHelp()`):**

```text
  content unlink <slug> [--standalone] [--dry-run]
```

**Flags:**
- `<slug>` (positional, required) — bare slug (never `blog/<slug>`).
- `--standalone` — mark the post as intentionally standalone to suppress convention pairing.
- `--dry-run` — preview unlink changes without writing.

**Example:**

```sh
pnpm content unlink en-my-post --standalone --dry-run
```

**Refusal / empty-state notes:**
- Missing slug fails with the usage error.
- Warns when a convention counterpart would still derive a link unless `--standalone` is passed.

### `prune`

**Purpose:** Report local orphans; with `--remote` also report/delete unused CDN files.

**Usage (verbatim from `printHelp()`):**

```text
  content prune [--remote] [--yes] [--dry-run]
```

**Flags:**
- `--remote` — include/report unused CDN files (and delete them only when confirmed).
- `--yes` — confirm deletion of remote orphans.
- `--dry-run` — preview/report without deleting.

**Example:**

```sh
pnpm content prune --remote --dry-run
```

**Refusal / empty-state notes:**
- Prints `nothing to prune` when no local/remote orphans are found.
- With `--remote` but without `--yes`, the command reports orphans and asks you to pass `--yes` to delete remote orphans.

## Frontmatter Reference

This section documents the series/translation-related frontmatter fields used by this work (at minimum). For the complete frontmatter schema see `packages/content/src/schema.ts`.

| Field | Type | Meaning |
|---|---|---|
| `series` | string (non-empty) | Series registry ID (e.g. `outreachy`, `lfx-mentorship`, `go`, `algorithms`). |
| `series_order` | positive integer | 1-based position within the series + language. |
| `translation` | string (slug) | Explicit reciprocal translation link (overrides filename convention). |
| `translation_standalone` | boolean | Suppress convention pairing; post has no language switch. |
| `translation_pending` | boolean | Marks a scaffolded draft as translation-in-progress (not drift, not missing). |

## Important Usage Notes

- Post-addressing commands take a BARE slug, never `blog/<slug>`:
  - `where <slug>`
  - `translate <slug>`
  - `unlink <slug>`
  - `rename <old-slug> <new-slug>`
  - `link <slug> <target>`
  - `add --post <slug>`
- `series` takes no positionals.
- `pnpm content check` MUST report zero errors; warnings are advisory.

## Validation

`pnpm content check` validates:

- Frontmatter schema
- Series catalog/membership
- Translation links (explicit `translation` > convention, `translation_standalone` suppression)
- Tag parity (via shared taxonomy)
- Cover/inlines and asset/meta consistency

Pass condition: **zero errors**. Warnings do not block.

## Source of Truth

The authoritative command list and usage strings come from `pnpm content --help` / `packages/content/src/cli.ts#printHelp()`. Keep this page in sync with that source.
