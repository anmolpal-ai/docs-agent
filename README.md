# docs-agent

Keep project guides in sync with code changes. One portable skill, **project-docs**, can trace a feature across modules, write a first-day walkthrough, or audit stale instructions without editing files.

## Install

From your project directory with Node.js and npm available, run

```sh
npx skills add anmolpal-ai/docs-agent
```

Choose the assistants and installation scope when prompted. To make the skill available across projects, add `-g`. To preview the available skills without installing, add `--list`. Start a new assistant session if needed.

## How to use

Open your project in your AI assistant and enter the matching prompt in chat.

### Codex

```text
$project-docs Update documentation based on my current changes.
```

### Claude Code

```text
/project-docs Generate complete project documentation.
```

### Antigravity

```text
Use project-docs to generate a KT guide for new developers.
```

### More examples

| Assistant | Example request |
| --- | --- |
| Codex | `$project-docs Update the guides affected by my staged changes only.` |
| Claude Code | `/project-docs Create a first-day setup guide and trace one request.` |
| Antigravity | Use project-docs to audit our feature guides against this branch. Report findings only. |

For other assistants, use their Agent Skills support or attach [SKILL.md](skills/project-docs/SKILL.md) and the relevant [templates](skills/project-docs/templates). File access and invocation syntax depend on your assistant.

## What changes

Suppose a retry default changes from three attempts to five. The skill asks the assistant to check implementation and tests, update the existing settings guide, check troubleshooting advice and record the change once. An unrelated formatting edit should produce no documentation churn.

- **Create** a project overview, feature guide, user walkthrough, architecture reference or knowledge transfer guide.
- **Update** from a named branch, PR, commit range or local edits. Specify the base and audience when useful.
- **Audit** for missing, stale or contradictory guidance with file references.
- **Summarize** a release with migration steps and links to verified changes.

Existing project conventions take priority. In a new project, expect linked Markdown pages under `docs/`. Review the diff before committing. Git retains revision history. Feature history distinguishes verified authors from pending edits.

## Boundaries

The skill runs when invoked by an assistant. It installs no background service, Git hooks or Google credentials. Automatic PR runs need a separate CI integration. Publishing to Google Docs requires a connected tool and explicit authorization. Check your assistant's data policies before using private repositories.

## Maintenance

Use `npx skills check` to inspect updates and `npx skills update project-docs` to refresh this skill. Use `npx skills remove project-docs` to uninstall. Match the installation scope with `-g` when needed.

See [contributing and testing](CONTRIBUTING.md) and the [MIT license](LICENSE).
