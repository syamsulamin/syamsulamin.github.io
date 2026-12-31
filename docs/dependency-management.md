# Dependency Management

This repository uses Renovate for regular dependency upgrades and Dependabot for security-only updates.

## Stable upgrade recommendations

Renovate creates pull requests for available dependency updates. Its configuration is designed to:

- Ignore prerelease versions.
- Respect the package registry's `latest` dist-tag.
- Wait three days after a release before proposing it.
- Require approval for major updates through the Renovate Dependency Dashboard.
- Run the repository CI checks before an upgrade is merged.

The recommended version is not accepted automatically. Review the release notes, compatibility changes, and CI result before merging an upgrade PR.

## Deprecated dependencies

The `dependency-health` workflow checks direct dependencies against npm registry metadata on pull requests and every Monday. A deprecated package produces a GitHub Actions warning containing:

- The package and requested version.
- The deprecation message from the package maintainer.
- The current `latest` registry candidate when available.

A deprecated package must not be replaced automatically based only on its name. Use the deprecation message, official package documentation, and release notes to decide whether to upgrade the same package or migrate to a replacement.

Run the check locally with:

```bash
pnpm run deps:check-deprecated
```

## Security vulnerabilities

Dependabot security alerts and security-update pull requests remain enabled separately from regular Renovate updates. Review the affected dependency, severity, fixed version, and compatibility checks before merging the security update.
