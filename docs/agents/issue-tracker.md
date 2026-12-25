# GitHub Issues

Use `gh` for issues and specs. Before filing the first issue in a session, run
`gh repo view --json nameWithOwner` and verify `MSBarbieri/msbarbieri-website`.
If the target differs, confirm it with the user before filing.

- Publish with `gh issue create --title "..." --body-file -`. Pass Markdown on stdin.
- Fetch with `gh issue view <number> --json number,title,body,labels,comments`.
- List with `gh issue list --state open`. Filter with `--label` as needed.
- Use `gh issue edit <number>` with `--add-label` or `--remove-label`.
- Explain the resolution with `gh issue comment <number> --body "..."` before running `gh issue close <number>`.

Use GitHub sub-issues and dependencies when available. Otherwise, start the
child issue with `Part of #<parent>` or `Blocked by: #<number>` as applicable.
Work can start once all blockers are closed.

**PRs as a request surface: no.**
