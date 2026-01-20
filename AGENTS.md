# Agent Instructions - Presentations Repository

This project uses **bd** (beads) for issue tracking. Issues are prefixed with `presentations-`.

## Presentation Workflow

Each presentation is developed in its own branch using git worktrees for isolation.

### Starting a New Presentation

```bash
# 1. Create a branch for the presentation
git branch <presentation-name>

# 2. Create a worktree in .worktrees/
git worktree add .worktrees/<presentation-name> <presentation-name>

# 3. Navigate to the worktree
cd .worktrees/<presentation-name>

# 4. Create a beads issue to track the work
bd create "<Presentation Title>" -p 1 --no-daemon
```

### Example

```bash
git branch solana-101
git worktree add .worktrees/solana-101 solana-101
cd .worktrees/solana-101
bd create "Solana 101 - Intro to Blockchain" -p 1 --no-daemon
```

### Worktree Best Practices

- **Use `--no-daemon`**: In worktrees, run bd commands with `--no-daemon` to prevent daemon conflicts
- **Sync from main**: Run `bd sync` from the main worktree to push beads changes
- **One presentation per branch**: Each presentation lives in its own branch for clean history

### Managing Worktrees

```bash
git worktree list                              # List active worktrees
git worktree remove .worktrees/<name>          # Remove when done
git branch -d <name>                           # Delete branch if no longer needed
```

## Beads Quick Reference

```bash
bd ready                              # Find available work
bd show <id>                          # View issue details
bd update <id> --status in_progress   # Claim work
bd close <id>                         # Complete work
bd sync                               # Sync with git
```

## Session Completion (Landing the Plane)

**When ending a work session**, you MUST complete ALL steps below. Work is NOT complete until `git push` succeeds.

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH TO REMOTE** - This is MANDATORY:
   ```bash
   git pull --rebase
   bd sync
   git push
   git status  # MUST show "up to date with origin"
   ```
5. **Clean up** - Clear stashes, prune remote branches
6. **Verify** - All changes committed AND pushed
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**
- Work is NOT complete until `git push` succeeds
- NEVER stop before pushing - that leaves work stranded locally
- NEVER say "ready to push when you are" - YOU must push
- If push fails, resolve and retry until it succeeds

## Directory Structure

```
presentations/
├── .beads/           # Beads database and config
├── .worktrees/       # Git worktrees for active presentations (gitignored)
├── AGENTS.md         # This file - agent instructions
├── CLAUDE.md         # Points here
└── <presentations>/  # Completed presentations merged to main
```
