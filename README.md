# Framework Router

**Smart routing system that recommends the best AI development framework based on your task description.**

Routes to: **BMAD-METHOD** | **Superpowers** | **OpenSpec** | **PaperClip**

---

## Quick Start

### Option 1: Command Line (Node.js)

```bash
node framework_router.js "I want to build a dark mode toggle with TDD and design review"
```

**Output:**
```
FRAMEWORK ROUTING ANALYSIS
=======================================================================

📊 ANALYSIS:
   You're building a single feature with emphasis on test-driven development
   and design validation before implementation. This is a classic feature
   development scenario.

SCORES:
  Superpowers    │████████████████░░░░│ 85%
     └─ Design-first TDD cycle is core strength
  OpenSpec       │████████████░░░░░░░░│ 72%
     └─ Can work but less emphasis on TDD
  BMAD-METHOD    │██████████░░░░░░░░░░│ 60%
     └─ Overkill for single feature
  PaperClip      │████░░░░░░░░░░░░░░░░│ 25%
     └─ Not for single-agent tasks

=======================================================================
✨ RECOMMENDED: Superpowers
   Confidence: 85%

   → HIGH CONFIDENCE AUTO-SELECT
   → Repository: https://github.com/obra/superpowers
   → Next: Start with brainstorming skill to refine design
```

### Option 2: In Claude Code CLI

1. Start new session: `claude-code new`
2. Describe your task: "I want to build X with Y"
3. I suggest framework automatically based on context
4. Confirm or pick alternative
5. Framework initialized

### Option 3: In Cowork

1. Create new session
2. Paste task description
3. I route to best framework
4. Review recommendation + confidence
5. Confirm to activate

### Option 4: Manual / Chat

Ask me directly:
- "Which framework should I use for X?"
- "Route this task to the right framework"
- "I'm not sure where to start"

---

## Compatible Tools & Extensions

### 🔧 SWAMP (Operational Automation)

**What it is:** AI-native automation for infrastructure, workflows, and system operations.

**Works with all 4 frameworks:**

| Framework | Integration | Example |
|-----------|-------------|---------|
| **BMAD-METHOD** | Architecture → Operational execution | Enterprise system with auto-deployed infrastructure |
| **Superpowers** | Feature development → Cloud integration | UI that manages EC2 instances |
| **OpenSpec** | Requirements clarity → Execution models | Spec for DNS audit workflow + SWAMP models |
| **PaperClip** | Agent orchestration → Automation | Autonomous DevOps team with infrastructure management |

**Use SWAMP when:**
- Infrastructure automation (EC2, Kubernetes, cloud resources)
- Operational workflows (credential rotation, DNS audits, fleet management)
- System administration tasks
- Agent-driven infrastructure management

**Router output includes:**
```
✨ RECOMMENDED: BMAD-METHOD
   Compatible Tools:
   ⚙️  SWAMP
       → Use when: Infrastructure automation, operational workflows
       → Example: Build operational layer: model infrastructure, define workflows
       → Pattern: BMAD for architecture → SWAMP for operational automation
       → Repo: https://github.com/systeminit/swamp
```

**Integration pattern:** Framework recommendation → Identify SWAMP need → Load SWAMP models/skills

[SWAMP Repository](https://github.com/systeminit/swamp)

---

## The Four Frameworks

### 🏗️ BMAD-METHOD (42.1k ⭐)
**Enterprise-scale, multi-domain, full lifecycle**

Best for:
- Complex systems spanning multiple domains
- Deep architectural planning needed
- Large teams with specialized roles
- Full lifecycle: brainstorm → design → implement → deploy
- Uncertainty about what's next

```
When to use:
✓ "Design a distributed order system with microservices"
✓ "Plan enterprise data pipeline for 1000+ agents"
✓ "Need help deciding architecture"

Skip when:
✗ Quick feature branch needed
✗ Single-feature task
```

[Repository](https://github.com/bmad-code-org/BMAD-METHOD) | [Docs](https://docs.bmad-method.org)

---

### ⚡ Superpowers (150k ⭐)
**Feature-driven, TDD, design-first, subagent collaboration**

Best for:
- New features with structured design
- Test-driven development non-negotiable
- Design validation before code essential
- Multiple agents reviewing work
- Iterative collaboration

```
When to use:
✓ "Build dark mode with tests and design review"
✓ "Implement payment processing with TDD"
✓ "Feature development with quality gates"

Skip when:
✗ Spec already locked (use OpenSpec)
✗ No time for design phase
✗ Multi-agent orchestration needed
```

[Repository](https://github.com/obra/superpowers) | [Blog Post](https://blog.fsck.com/2025/10/09/superpowers/)

---

### 📋 OpenSpec (37.7k ⭐)
**Spec-driven lightweight, proposal → specs → design → tasks**

Best for:
- Spec clarity important but flexible
- Using multiple AI assistants (Claude, Cursor, Copilot, etc.)
- Brownfield + greenfield projects
- Lightweight artifact-driven workflow
- Iterative spec refinement

```
When to use:
✓ "Write spec, design, then implement incrementally"
✓ "Lightweight spec layer without ceremony"
✓ "Multi-tool environment (Claude + Cursor + Copilot)"

Skip when:
✗ Spec already written (start implementation)
✗ No time for spec writing
✗ Multi-agent orchestration needed
```

[Repository](https://github.com/Fission-AI/OpenSpec/) | [Docs](https://github.com/Fission-AI/OpenSpec/blob/main/docs/getting-started.md)

---

### 🤖 PaperClip (46.6k ⭐)
**Multi-agent orchestration, autonomous companies, budget/governance**

Best for:
- Running 3+ agents autonomously
- Cost limits & budget enforcement
- Org structures (CEO, CTO, engineers, designers)
- Long-running workflows with governance
- Portfolio management across projects

```
When to use:
✓ "Run 5+ agents as a company 24/7"
✓ "Need cost control and approval gates"
✓ "Autonomous workflows with budgets"

Skip when:
✗ Single agent or minimal coordination
✗ Short-term one-off task
✗ Cost/governance not needed
```

[Repository](https://github.com/paperclipai/paperclip) | [Docs](https://paperclip.ing/docs)

---

## Routing Logic

### High Confidence (≥75%)
- Auto-selects framework
- Shows reasoning
- Provides next step

### Moderate Confidence (50-74%)
- Shows top pick + score
- Lists 2-3 alternatives
- Lets you choose

### Low Confidence (<50%)
- Shows all 4 scores side-by-side
- Asks for clarification
- Suggests additional details

---

## Scoring Factors

The router considers:

| Factor | BMAD | Superpowers | OpenSpec | PaperClip |
|--------|------|-------------|----------|-----------|
| **Complexity** | High (100) | Medium (60) | Low (30) | Multi-agent (90) |
| **Architecture** | 💯 | 60 | 40 | 80 |
| **TDD Focus** | 40 | 💯 | 50 | 30 |
| **Spec-Driven** | 50 | 40 | 💯 | 40 |
| **Multi-Agent** | 70 | 60 | 30 | 💯 |
| **Autonomy (24/7)** | 30 | 20 | 20 | 💯 |
| **Cost Control** | 20 | 10 | 10 | 💯 |
| **Speed to Code** | Slow | Medium | Fast | N/A |

---

## Decision Tree

```
┌─ "Run 5+ agents autonomously, 24/7" 
│  → PAPERCLIP (94%)
│
├─ "Complex system, multiple domains, full lifecycle"
│  → BMAD-METHOD (88%)
│
├─ "New feature, need design approval + TDD"
│  → SUPERPOWERS (85%)
│
└─ "Lightweight spec, iterative, multi-tool"
   → OPENSPEC (78%)
```

---

## Files Included

### 1. `framework_router.js`
Command-line tool. Usage:
```bash
node framework_router.js "your task description"
```

Requires: Node.js 18+, @anthropic-ai/sdk

### 2. `framework_routing_system_prompt.py`
System prompt for Claude in Claude Code / Cowork. Include in your system instructions to enable automatic routing.

### 3. `framework_routing_config.json`
Configuration matrix with:
- Scoring factors for each framework
- Routing decision rules
- Confidence thresholds
- User interaction flows

---

## Integration Points

### Claude Code CLI

Add to your system prompt or initialization:
```python
# Load framework routing
from framework_routing_system_prompt import FRAMEWORK_ROUTING_PROMPT

system_messages = [
    FRAMEWORK_ROUTING_PROMPT,
    "... rest of your system instructions"
]
```

### Cowork

When starting a new session:
1. Describe task
2. I detect framework routing prompt
3. Analyze and recommend
4. Initialize framework

### Manual Chat

Just ask:
- "Which framework for building X?"
- "Route this task"
- "Should I use BMAD or Superpowers?"

---

## Examples

### Example 1: Clear Winner

**Task:** "Build a dark mode toggle for our React app with tests"

**Analysis:**
- Feature-focused: +30
- TDD required: +35
- Design validation: +20

**Result:**
```
✨ SUPERPOWERS (85% confidence)
   → Design-first TDD cycle is core
   → Repository: github.com/obra/superpowers
   → Next: Start brainstorming skill
```

---

### Example 2: Mixed Signals

**Task:** "We have 20 Claude Code tabs doing different things, need to track work"

**Analysis:**
- Multi-agent coordination: +50
- Cost tracking needed: +35
- Governance required: +30

**Result:**
```
★ PAPERCLIP (87% confidence)
   → Multi-agent orchestration + cost control
   → Repository: github.com/paperclipai/paperclip
   
   Other option:
   • BMAD-METHOD (52%)
```

---

### Example 3: Uncertain

**Task:** "Help me organize a side project"

**Analysis:**
- Unclear scope
- Could be single feature or multi-project
- Governance needs unknown

**Result:**
```
❓ Scores:
  • SUPERPOWERS: 68%
  • OPENSPEC: 65%
  • PAPERCLIP: 55%
  • BMAD-METHOD: 48%

Tell me more:
- Single feature or multiple features?
- How many agents/collaborators?
- Design-first or code-first?
```

---

## FAQ

**Q: Can I use multiple frameworks?**
A: Yes. Typical pattern:
- OpenSpec for requirements → BMAD for architecture → Superpowers for features
- Or BMAD for planning → PaperClip for autonomous execution

**Q: What if I disagree with the recommendation?**
A: Trust your gut. These are suggestions. Tell me "Use X instead" and I'll adapt.

**Q: Can I switch mid-project?**
A: Yes, but recommend finishing current phase first. They're complementary, not conflicting.

**Q: Which is "best"?**
A: None. They solve different problems. Best = right fit for your use case.

**Q: How often should I route?**
A: Once per major task/phase. Routing is cheap; redoing a project isn't.

---

## Configuration

Edit `framework_routing_config.json` to:
- Adjust scoring factors
- Change confidence thresholds
- Add custom decision rules
- Customize output format

---

## Troubleshooting

### Router returns low confidence
→ Provide more details about your task (scope, team size, timeline)

### Recommended framework doesn't feel right
→ Ask me to compare 2 frameworks directly
→ Or describe what you need (e.g., "I need budget control")

### Can't install dependencies
→ Ensure Node.js 18+ installed
→ `npm install @anthropic-ai/sdk`

---

## Quick Reference Card

| Need | Framework |
|------|-----------|
| Enterprise architecture | BMAD-METHOD |
| Feature + TDD + design | Superpowers |
| Lightweight spec + multi-tool | OpenSpec |
| Multi-agent + autonomy | PaperClip |
| Single quick feature | Superpowers |
| Complex org structure | PaperClip |
| Iterative brainstorm | BMAD-METHOD |
| Code quality focus | Superpowers |

---

## Next Steps

1. **Try the router:** `node framework_router.js "describe your task"`
2. **Pick a framework:** Follow the recommendation
3. **Clone the repo:** Visit the framework's GitHub
4. **Initialize:** Follow the framework's quickstart
5. **Build:** Start with their recommended first step

---

**Questions?** Ask me directly in chat. I can compare frameworks, explain choices, or route new tasks.

**Ready to start?** Describe your next project and I'll recommend a framework.
