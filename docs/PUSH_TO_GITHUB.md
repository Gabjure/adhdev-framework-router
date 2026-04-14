# Push to GitHub

Everything is ready to push to `git@github.com:Gabjure/adhdev-framework-router.git`

## Current Repository State

```
adhdev-framework-router/
├── .claude/skills/
│   ├── framework-selector/SKILL.md
│   └── framework-compare/SKILL.md
├── INSTALLATION.md
├── SKILLS_QUICK_REFERENCE.md
├── PHASE_1_COMPLETE.md
├── DEVELOPMENT_PLAN.md
├── README.md
├── SWAMP_INTEGRATION.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── framework_router.js
├── framework_routing_config.json
├── framework_routing_system_prompt.py
├── package.json
├── .gitignore
└── .git/
```

## Push to GitHub

```bash
cd /mnt/user-data/outputs

# Add remote (if not already set)
git remote add origin git@github.com:Gabjure/adhdev-framework-router.git

# Or update if remote already exists
git remote set-url origin git@github.com:Gabjure/adhdev-framework-router.git

# Push everything
git push -u origin master
```

## Verify Push

After pushing, check GitHub:
```
https://github.com/Gabjure/adhdev-framework-router
```

Should show all files including:
- `.claude/skills/framework-selector/SKILL.md`
- `.claude/skills/framework-compare/SKILL.md`
- All documentation

## Then Use Skills Globally

Once pushed, install anywhere:

```bash
# Clone
git clone git@github.com:Gabjure/adhdev-framework-router.git ~/Dev/adhdev-framework-router

# Link to global skills
ln -s ~/Dev/adhdev-framework-router/.claude/skills/framework-selector ~/.claude/skills/
ln -s ~/Dev/adhdev-framework-router/.claude/skills/framework-compare ~/.claude/skills/

# Verify
ls -la ~/.claude/skills/
```

Done! Skills work from any project.
