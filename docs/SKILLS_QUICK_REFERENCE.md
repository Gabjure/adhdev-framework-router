# Claude Code Skills - Quick Reference

## The 2 Skills

### 1. `framework-selector`
**Purpose:** Route your task to the best framework + check if SWAMP applies

**When to use:**
- "I want to build X"
- Start a fresh project
- Unsure which framework to use
- Have infrastructure/ops needs

**What it does:**
1. Analyzes your task (scope, complexity, team)
2. Scores all 4 frameworks (0-100)
3. Shows confidence level + reasoning
4. **Detects if SWAMP applies** (infrastructure, operations, automation)
5. Suggests next concrete step

**Output example:**
```
✨ RECOMMENDED: Superpowers (87% confidence)

Why: Single feature + TDD + design validation = Superpowers specialty

Next: Start with brainstorming skill

Compatible Tool:
⚙️ SWAMP (if this feature integrates with cloud resources)
```

---

### 2. `framework-compare`
**Purpose:** Compare frameworks side-by-side + explain compatible tools

**When to use:**
- "Compare X and Y frameworks"
- "Why should I use X over Y?"
- "Tell me about SWAMP"
- Stuck between 2 options
- Want integration patterns explained

**What it does:**
1. Shows side-by-side scoring (all dimensions)
2. Highlights trade-offs
3. Ranks frameworks by specific criteria
4. **Explains compatible tools** (SWAMP, deployment tools, etc.)
5. Shows integration patterns (e.g., BMAD + SWAMP)
6. Answers misconceptions

**Output example:**
```
COMPARING: Superpowers vs BMAD-METHOD

Dimension              Superpowers    BMAD-METHOD    Winner
────────────────────────────────────────────────────────────
Speed to code         ⭐⭐⭐⭐⭐      ⭐⭐          Super
Enterprise ready      ⭐⭐⭐          ⭐⭐⭐⭐⭐     BMAD
Design validation     ⭐⭐⭐⭐⭐      ⭐⭐⭐⭐      Super

Trade-offs:
Super wins on: Speed, design-first simplicity
BMAD wins on: Enterprise scale, architectural depth

⚙️ SWAMP Integration:
  BMAD + SWAMP: Architecture + operational layer
  Super + SWAMP: Feature + cloud integration
```

---

## How They Work Together

```
Start a new project
       ↓
You describe: "I want to build X"
       ↓
framework-selector triggers
  ├─ Analyzes your task
  ├─ Recommends framework
  ├─ Checks SWAMP compatibility
  └─ Suggests next step
       ↓
If you're unsure or want details:
  "Compare this with Y" OR "Tell me about SWAMP"
       ↓
framework-compare triggers
  ├─ Shows side-by-side comparison
  ├─ Explains trade-offs
  ├─ Shows tool integration patterns
  └─ Answers your specific question
```

---

## Skill Trigger Examples

### framework-selector (What triggers it)
```
"I want to build a dark mode toggle"
→ framework-selector activates

"Which framework should I use for X?"
→ framework-selector activates

"I'm building an autonomous DevOps company"
→ framework-selector activates (+ detects PaperClip + SWAMP)

"Help me organize this side project"
→ framework-selector activates
```

### framework-compare (What triggers it)
```
"Compare Superpowers and BMAD-METHOD"
→ framework-compare activates

"Why shouldn't I use Superpowers for enterprise?"
→ framework-compare activates

"Tell me more about SWAMP"
→ framework-compare activates

"What's the best framework for TDD?"
→ framework-compare activates
```

---

## Skills Built-In (No Need for Separate Ones)

| Old Plan | New Plan | Where It Lives |
|----------|----------|---|
| `framework-selector` | `framework-selector` skill | Step 1-4 |
| `swamp-check` | **Built into** `framework-selector` | Step 4 |
| `framework-compare` | `framework-compare` skill | Step 2-4 |
| `compatible-tools-explain` | **Built into** `framework-compare` | Step 3 |

---

## Installation & Setup

### Quick Start (You Already Have ~/.claude/skills/)

Register skills globally so they work in **any project**:

```bash
# 1. Clone adhdev-framework-router
git clone git@github.com:Gabjure/adhdev-framework-router.git ~/Dev/adhdev-framework-router

# 2. Create symlinks to your existing skills directory
ln -s ~/Dev/adhdev-framework-router/framework-router-skills/framework-selector ~/.claude/skills/
ln -s ~/Dev/adhdev-framework-router/framework-router-skills/framework-compare ~/.claude/skills/

# 3. Verify
ls -la ~/.claude/skills/
```

**Result:** Skills available from any project without copying.

### Full Setup Guide

See `INSTALLATION.md` for detailed setup, troubleshooting, and updates.

### Testing in Claude Code

Try these prompts to test:

**Test framework-selector:**
```
"I want to build a payment processing feature with tests and design review"
```

**Test framework-compare:**
```
"Compare Superpowers vs BMAD-METHOD for this task"
```

**Test SWAMP detection:**
```
"Build automated EC2 fleet management with compliance audits"
```

**Test tool explanation:**
```
"Tell me how SWAMP works with PaperClip"
```

---

## Key Features

### framework-selector
✅ Analyzes task complexity automatically
✅ Detects multi-agent scenarios
✅ **Built-in SWAMP detection** (no separate call)
✅ Shows confidence score
✅ Suggests concrete next step
✅ Explains reasoning clearly

### framework-compare
✅ Compare 2-4 frameworks simultaneously
✅ Shows scoring breakdown (all dimensions)
✅ Highlights trade-offs visually
✅ **Explains tool integration patterns** (built-in)
✅ Answers "why not X?" directly
✅ Clarifies misconceptions

---

## Common Workflows

### Workflow 1: "I'm Starting Something New"
```
You: "I'm building an E-commerce platform with real-time inventory"

framework-selector → "Use BMAD-METHOD (multi-domain complexity)"
                     "SWAMP applies (inventory sync with warehouse systems)"
                     "Next: Start architecture phase"

You: "How does SWAMP fit exactly?"

framework-compare → [Shows BMAD + SWAMP integration pattern]
```

### Workflow 2: "I'm Unsure Between Two"
```
You: "Should I use Superpowers or OpenSpec?"

framework-compare → [Side-by-side comparison]
                    "Use Superpowers if: speed + quality critical"
                    "Use OpenSpec if: lightweight spec needed"

You: "But our team is distributed, needs multiple tools"

framework-compare → [Shows OpenSpec + multi-tool capability]
                    "OpenSpec works with Claude, Cursor, Copilot"
```

### Workflow 3: "Tell Me About Tools"
```
You: "What's this SWAMP thing everyone mentions?"

framework-compare → [Full SWAMP profile]
                    [Integration with each framework]
                    [Real use cases]
                    [When to use it]

You: "Does it work with PaperClip?"

framework-compare → [SWAMP + PaperClip integration pattern shown]
```

---

## What Each Skill Contains

### framework-selector/SKILL.md
- **Frontmatter:** name, description, trigger contexts
- **Step 1:** Analyze task (scope, workflow, team signals)
- **Step 2:** Score frameworks (detailed matrix)
- **Step 3:** Present recommendation (confidence levels)
- **Step 4:** Check for SWAMP (keywords, patterns)
- **Examples:** 3 realistic scenarios
- **Checklist:** Success indicators

### framework-compare/SKILL.md
- **Frontmatter:** name, description, trigger contexts
- **Step 1:** Identify comparison type (framework vs framework, tool, feature)
- **Step 2:** Build comparison data (matrices, rankings)
- **Step 3:** Format output (visual side-by-side, tool details)
- **Step 4:** Answer the question (trade-offs, misconceptions)
- **Data:** All frameworks ranked by dimension
- **Misconceptions:** Common questions answered

---

## FAQ

**Q: Do I need to install anything?**
A: No. Copy the `.claude/skills/` folder to your project and Claude Code finds them.

**Q: Can I use just one skill?**
A: Yes. They work independently. But together they're more powerful.

**Q: What if the recommendation doesn't feel right?**
A: Use framework-compare to explore alternatives. Skills suggest, you decide.

**Q: Can these skills be used outside Claude Code?**
A: Technically yes—they're just Markdown. But they're optimized for Claude Code context.

**Q: Do the skills learn from my feedback?**
A: No. They use fixed scoring matrices. But you can suggest improvements.

---

## Next Steps

1. **Copy skills to your project:**
   ```
   cp -r .claude/skills/ your-project/.claude/
   ```

2. **Start Claude Code in that project**

3. **Try the first prompt:**
   ```
   "I want to build X"
   ```

4. **Skills activate automatically**

5. **Keep iterating** (compare, explore, decide)

---

**Ready to route your next project?** Start with "I want to build..." and framework-selector handles the rest.
