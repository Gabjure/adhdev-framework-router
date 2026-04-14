# Framework Router Skills - Installation Guide

## Installation

Your skills are already in `~/.claude/skills/` with the framework-router repository.

### Setup

```bash
# 1. Clone adhdev-framework-router
git clone git@github.com:Gabjure/adhdev-framework-router.git ~/Dev/adhdev-framework-router

# 2. Link skills to your home directory
ln -s ~/Dev/adhdev-framework-router/.claude/skills/framework-selector ~/.claude/skills/
ln -s ~/Dev/adhdev-framework-router/.claude/skills/framework-compare ~/.claude/skills/

# 3. Verify
ls -la ~/.claude/skills/
```

### That's It!

Skills are now discoverable globally in Claude Code from any project.

---

## Usage

In any project:

```bash
cd any-project
claude-code
```

Type: `"I want to build X"`

Skills trigger automatically!

---

## Project Structure

```
adhdev-framework-router/
├── .claude/skills/
│   ├── framework-selector/SKILL.md
│   └── framework-compare/SKILL.md
├── framework_router.js
├── framework_routing_config.json
└── (documentation)
```

---

## Updating

```bash
cd ~/Dev/adhdev-framework-router
git pull origin main
# Skills automatically updated!
```

---

## Troubleshooting

### Skills Not Found

Check symlinks:
```bash
ls -la ~/.claude/skills/
```

### Restart Claude Code

```bash
pkill -f claude-code
```

Then start again in your project.


