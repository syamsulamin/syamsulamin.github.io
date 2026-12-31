# Git Workflow

This document defines the Git workflow for this repository.

## Main branch

`main` is the primary production branch.

- Do not push directly to `main`.
- All changes must be introduced through a pull request (PR).
- PRs must receive review and pass all CI checks before merging.
- Use squash merge to keep the `main` history concise.
- Delete work branches after their PRs have been merged.

## Work branches

Every task must start from the latest `main`. Use the following naming pattern:

```text
type/description
```

Examples:

- `feat/add-contact-form`
- `fix/mobile-navbar`
- `docs/update-git-workflow`
- `chore/update-dependencies`

Create a new work branch with:

```bash
git switch main
git pull --ff-only origin main
git switch -c feat/change-description
```

If `main` changes while work is in progress, synchronize the work branch before opening a PR:

```bash
git fetch origin
git rebase origin/main
```

Resolve any conflicts and rerun the relevant local checks before pushing.

## Commit messages

Use the [Conventional Commits](https://www.conventionalcommits.org/) format:

```text
<type>(<scope>): <subject>
```

The `scope` is optional. Write the subject in the imperative mood, use lowercase, and do not add a period at the end.

Supported types:

| Type | Usage |
| --- | --- |
| `feat` | Add a new feature |
| `fix` | Fix a bug |
| `docs` | Change documentation |
| `refactor` | Restructure code without changing behavior |
| `test` | Add or update tests |
| `chore` | Perform general maintenance |
| `ci` | Change CI/CD configuration |
| `build` | Change the build system or build dependencies |
| `perf` | Improve performance |
| `revert` | Revert a previous commit |

Valid examples:

```text
feat(profile): add contact section
fix(navbar): prevent mobile menu overflow
docs: document git workflow
chore: update dependencies
```

For backward-incompatible changes, add `!` after the type or use a `BREAKING CHANGE` footer:

```text
feat(api)!: replace chat response format
```

## Pull requests

Before opening a PR:

1. Confirm that the branch was created from the latest `main`.
2. Confirm that commits follow the Conventional Commits format.
3. Run relevant local checks; for application changes, run at least lint and typecheck.
4. Push the branch to the remote:

   ```bash
   git push -u origin feat/change-description
   ```

5. Open a PR targeting `main`.
6. Include a summary, risks, and testing instructions in the PR description.
7. Address review feedback and fix all failing CI checks.

## `main` branch protection checklist

Maintainers should configure a branch protection rule or repository ruleset for `main` with the following requirements:

- Require a pull request before merging.
- Require at least one approving review.
- Require status checks to pass before merging, including the CI workflow.
- Dismiss stale approvals when new commits are pushed.
- Block force pushes.
- Block branch deletion.
- Restrict direct pushes to `main` to the administrators who genuinely need that access.
- Enable squash merge and disable other merge methods if required by the repository policy.
