---
description: Apply these rules when working with Git branches and commits.
---

# Git

- Before editing, check the current branch and working tree. Create a short, descriptive task branch from the intended base, such as `feat/order-cancellation`. Reuse the branch when continuing the same task.
- Keep all task changes on that branch. Preserve existing work and stage only task-related changes, selecting individual hunks when a file contains unrelated edits.
- Make atomic commits in a logical order. Each commit should represent one coherent change and include its corresponding tests or documentation when applicable.
- Follow Conventional Commits: `<type>(<scope>): <summary>`. Choose the type that describes the change, use a specific, consistent scope for the affected feature or module, and write a short imperative summary. Example: `feat(orders): allow cancellation before shipment`. Mark breaking changes with `!` before the colon or a `BREAKING CHANGE:` footer.
- Never add `Co-Authored-By:` trailers (or any other attribution lines) to commit messages.
- Before handoff, review the commits and diff against the base branch and confirm that all intended changes are committed. Report the local branch name and flag any outstanding issues.
- Leave the branch ready for review. Push, open a pull request, or merge only when the user explicitly asks.