---
name: framework-selector
description: Analyzes a development task and recommends the best framework (BMAD-METHOD, Superpowers, OpenSpec, or PaperClip). Use this skill whenever a user describes what they want to build—a new feature, system, workflow, or project—and wants to know which framework fits best. Also detects if SWAMP (operational automation) should be part of the plan. Works for any project scope from small features to enterprise systems.
---

# Framework Selector

Route development tasks to the best framework and detect operational needs.

## Purpose

When you hear a development task, analyze it and recommend:
1. **Best framework** (BMAD-METHOD, Superpowers, OpenSpec, or PaperClip)
2. **Confidence level** (how sure you are)
3. **Why** this framework matches the task
4. **If SWAMP applies** (infrastructure/ops automation needs)
5. **Next step** to get started

## When to Use This Skill

Trigger whenever:
- User describes a new task or project idea
- User asks "which framework should I use?"
- User starts a fresh chat with a task description
- User is unsure about their development approach
- Task involves infrastructure, operations, or automation (check for SWAMP)

## How to Use

### Step 1: Analyze the Task

Extract key signals from the user's description:

**Scope signals:**
- Single feature → Superpowers
- Complex enterprise system → BMAD-METHOD
- Lightweight spec-driven approach → OpenSpec
- Multi-agent autonomous work → PaperClip

**Workflow signals:**
- Infrastructure/cloud/automation → Check SWAMP
- Test-driven development → Superpowers
- Design validation important → Superpowers
- Spec clarity needed → OpenSpec
- 24/7 autonomous execution → PaperClip

**Team signals:**
- Solo/small team → Superpowers or OpenSpec
- Large enterprise team → BMAD-METHOD
- Multiple autonomous agents → PaperClip

### Step 2: Score the Frameworks

Use this scoring matrix (0-100 for each):

| Signal | BMAD | Super | OpenSpec | Paperclip |
|--------|------|-------|----------|-----------|
| Enterprise scale | 40 | 10 | 15 | 30 |
| Single feature | 10 | 40 | 30 | 5 |
| TDD focused | 20 | 40 | 25 | 10 |
| Spec-driven | 25 | 30 | 40 | 20 |
| Multi-agent | 30 | 20 | 15 | 50 |
| Architecture heavy | 40 | 20 | 25 | 30 |
| Ops/automation | 25 | 20 | 25 | 40 |
| Design first | 30 | 40 | 35 | 15 |
| Fast to code | 15 | 35 | 40 | 10 |
| Governance/budgets | 20 | 10 | 15 | 45 |

### Step 3: Present Recommendation

**High confidence (≥75%):**
```
✨ RECOMMENDED: [Framework Name]
   Confidence: [%]

   Why: [2-3 sentence explanation]
   
   Repository: [Link]
   
   Next: [Concrete first step]
```

**Moderate confidence (50-74%):**
```
★ Top Pick: [Framework Name] ([%])
  
  Other options:
  • [Alternative] ([%])
  • [Alternative] ([%])
  
  Which feels right, or should I explain the differences?
```

**Low confidence (<50%):**
```
Close call—give me more details:
- Is this enterprise-scale or small feature?
- Will you need infrastructure automation?
- How many people are involved?
- Do you need design validation before code?
```

### Step 4: Check for SWAMP

If task mentions:
- Infrastructure (EC2, Kubernetes, cloud resources)
- Operations (credential rotation, fleet management, audits)
- Workflows (automation, orchestration, scheduled tasks)
- System administration

**Then add:**
```
⚙️  Compatible Tool: SWAMP

SWAMP handles operational automation:
→ Pattern: [Framework] for [dev approach] → SWAMP for [ops layer]
→ Example: [Concrete use case]
→ Repo: https://github.com/systeminit/swamp

Would you like to integrate SWAMP?
```

## Examples

### Example 1: Clear Feature Task
**User:** "I want to build a dark mode toggle for our React app with tests and design approval"

**Analysis:**
- Single feature: ✓
- TDD emphasized: ✓
- Design validation: ✓
- No infrastructure: ✓

**Output:**
```
✨ RECOMMENDED: Superpowers
   Confidence: 87%
   
   Why: This is textbook Superpowers territory. Design-first refinement 
        + TDD cycle is its core strength, and you've explicitly asked 
        for both.
   
   Repository: https://github.com/obra/superpowers
   
   Next: Start with the brainstorming skill to refine your design, 
         then move to TDD cycle.
```

### Example 2: Enterprise + Ops
**User:** "Build automated infrastructure audit system with multi-region EC2 fleet management, compliance reporting, and alerts"

**Analysis:**
- Enterprise scale: ✓
- Architecture heavy: ✓
- Infrastructure automation: ✓✓
- Ops workflow: ✓
- No single feature: ✓

**Output:**
```
✨ RECOMMENDED: BMAD-METHOD
   Confidence: 89%
   
   Why: Enterprise-scale system with complex architecture across 
        multiple domains (infra, compliance, alerting). BMAD's 
        specialized agents and full lifecycle management fit perfectly.
   
   Repository: https://github.com/bmad-code-org/BMAD-METHOD
   
   Next: Start with architecture phase.
   
   ⚙️  Compatible Tool: SWAMP
   
   Pattern: BMAD for architecture → SWAMP for operational automation
   
   Example: BMAD designs the audit system architecture; SWAMP provides 
            models for EC2 queries, compliance checks, and alerting.
   
   Repo: https://github.com/systeminit/swamp
   
   Should we plan both in parallel?
```

### Example 3: Uncertain
**User:** "Help me organize a side project"

**Analysis:**
- Unclear scope
- No signals extracted yet

**Output:**
```
I need a bit more detail to route you correctly.

Quick questions:
- What are you building? (feature, system, workflow, tool?)
- How many people are involved?
- Does it interact with cloud/infrastructure, or pure code?
- Do you need design approval before starting code?
- How long will it take? (days, weeks, months?)

Once I know these, I can recommend the perfect framework.
```

## Output Checklist

- [ ] Framework identified
- [ ] Confidence score shown
- [ ] Clear reasoning given
- [ ] SWAMP detected and noted (if applicable)
- [ ] Next concrete step suggested
- [ ] Repo links provided
- [ ] User can make confident decision

## Integration with Other Skills

After recommending a framework, users may:
- Ask "compare this with X" → Use `framework-compare` skill
- Want more details on a tool → Use `framework-compare` (includes tool details)
- Need architecture guidance → Start BMAD workflow
- Need feature development → Start Superpowers workflow
- Need spec clarity → Start OpenSpec workflow
- Need agent orchestration → Start PaperClip workflow

## Common Misconceptions to Clarify

**"Can I use multiple frameworks?"**
Yes. Typical pattern: OpenSpec for requirements → BMAD for architecture → Superpowers for features.

**"What if I disagree with the recommendation?"**
These are suggestions based on common patterns. Trust your instinct. Tell me why you prefer a different framework and I'll adapt.

**"Is one framework better than others?"**
No. Right tool = right fit. Each excels in different scenarios.

**"Should I worry about SWAMP?"**
Only if your task involves infrastructure, operations, or system automation. Pure development? Skip SWAMP.

## Success Indicators

You've done this skill right when:
- User feels confident in the framework choice
- They understand *why* it was recommended
- They know if SWAMP applies
- They have a clear next step
- They can start working immediately
