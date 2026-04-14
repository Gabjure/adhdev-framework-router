---
name: framework-compare
description: Compares frameworks side-by-side and explains compatible tools integration. Use this skill when users want to understand differences between frameworks, see trade-offs, ask "why not X?", compare integration patterns with tools like SWAMP, or want detailed tool explanations. Essential for making confident framework decisions when multiple options seem viable.
---

# Framework Compare

Compare frameworks side-by-side and explore compatible tools.

## Purpose

When users are deciding between frameworks or want to understand a tool deeper:
1. **Compare** 2-4 frameworks with scoring breakdown
2. **Show trade-offs** (what each wins/loses at)
3. **Explain compatible tools** integration patterns
4. **Clarify misconceptions** about frameworks
5. **Help make confident decision**

## When to Use This Skill

Trigger whenever users:
- Ask "compare X and Y frameworks"
- Say "why should I use X over Y?"
- Want to understand differences between 2+ frameworks
- Ask about a specific tool (SWAMP, etc.)
- Want to see "pros and cons" of a framework
- Are stuck between 2 viable options
- Want to know integration patterns (e.g., "how does SWAMP work with BMAD?")

## How to Use

### Step 1: Identify What They Want to Compare

**Type A: Framework vs Framework**
```
"Should I use Superpowers or BMAD-METHOD?"
→ Show side-by-side comparison
```

**Type B: Tool Integration**
```
"Tell me about SWAMP" or "How does SWAMP work with PaperClip?"
→ Explain tool + integration patterns
```

**Type C: Feature Comparison**
```
"Which framework is best for TDD?" or "Who's best at design validation?"
→ Show frameworks ranked by that criterion
```

### Step 2: Build Comparison Data

#### Comparison Matrix (All Frameworks)

```
Dimension                  BMAD    Super   OpenSpec  Paperclip
──────────────────────────────────────────────────────────────
Setup time                 High    Medium  Low       Very High
Speed to first code        Slow    Fast    Medium    N/A
Learning curve             Steep   Medium  Gentle    Steep
Team size (ideal)          Large   Small   Medium    Multiple
Enterprise ready           ⭐⭐⭐⭐⭐ ⭐⭐⭐   ⭐⭐     ⭐⭐⭐⭐⭐
TDD/Testing focus          ⭐⭐    ⭐⭐⭐⭐⭐ ⭐⭐⭐   ⭐⭐
Design validation          ⭐⭐⭐⭐ ⭐⭐⭐⭐⭐ ⭐⭐⭐⭐  ⭐⭐
Spec-driven approach       ⭐⭐⭐   ⭐⭐⭐   ⭐⭐⭐⭐⭐ ⭐⭐
Multi-agent coordination   ⭐⭐⭐⭐ ⭐⭐⭐⭐ ⭐⭐     ⭐⭐⭐⭐⭐
Autonomous 24/7 capable    ⭐⭐    ⭐⭐    ⭐⭐     ⭐⭐⭐⭐⭐
Governance/approval gates  ⭐⭐⭐   ⭐⭐    ⭐⭐     ⭐⭐⭐⭐⭐
Cost control per agent     ⭐⭐    ⭐      ⭐⭐     ⭐⭐⭐⭐⭐
```

### Step 3: Format Output

**When comparing 2-3 frameworks:**

```
┌────────────────────────────────────────────────────┐
│ COMPARING: Superpowers vs BMAD-METHOD              │
└────────────────────────────────────────────────────┘

DIMENSION              SUPERPOWERS          BMAD-METHOD        WINNER
─────────────────────────────────────────────────────────────────────
Speed to code         ⭐⭐⭐⭐⭐ Days       ⭐⭐ Weeks        Super
Design validation     ⭐⭐⭐⭐⭐ Built-in   ⭐⭐⭐⭐ Optional   Super
Enterprise ready      ⭐⭐⭐ Good          ⭐⭐⭐⭐⭐ Excellent  BMAD
Architectural depth   ⭐⭐⭐ Basic         ⭐⭐⭐⭐⭐ Deep      BMAD
TDD/Testing          ⭐⭐⭐⭐⭐ Core        ⭐⭐ Optional      Super
Governance control    ⭐⭐ Limited         ⭐⭐⭐ Structured   BMAD
Team coordination     ⭐⭐⭐⭐ Good         ⭐⭐⭐⭐⭐ Excellent  BMAD
Simplicity/learning   ⭐⭐⭐⭐ Easy         ⭐⭐⭐ Complex      Super

TRADE-OFFS:
  Superpowers wins on: Speed, simplicity, design-first approach
  BMAD wins on: Enterprise complexity, architectural guidance, governance

RECOMMENDATION:
  Use Superpowers if: You need a feature shipped fast with quality
  Use BMAD if: Enterprise system with multi-domain complexity needed
```

**When explaining a tool:**

```
⚙️  SWAMP (Operational Automation)

WHAT IT IS:
  AI-native orchestration for infrastructure, workflows, and operations.
  Models + Definitions + Workflows for infrastructure-as-code patterns.

WORKS BEST WITH:
  ★ PaperClip (Agents need operations) - 95% fit
  ★ BMAD-METHOD (Architecture + ops layer) - 90% fit  
  ★ OpenSpec (Spec includes automation) - 80% fit
  ★ Superpowers (Feature needs cloud integration) - 75% fit

INTEGRATION PATTERNS:

1️⃣  With PaperClip:
    Autonomous DevOps company orchestrated by PaperClip
    ↓ agents need infrastructure automation ↓
    SWAMP models + workflows for EC2, Kubernetes, credentials
    
    Example: CEO agent in PaperClip → routes to DevOps agent → 
             DevOps agent runs SWAMP workflows for infrastructure

2️⃣  With BMAD-METHOD:
    Enterprise system architecture designed by BMAD
    ↓ includes operational layer ↓
    SWAMP models for infrastructure, audits, compliance
    
    Example: BMAD designs audit system → operational agents run 
             SWAMP workflows for continuous compliance checks

3️⃣  With OpenSpec:
    Lightweight spec for operational automation
    ↓ proposal → specs → design ↓
    SWAMP definitions instantiate the spec, workflows execute it
    
    Example: Spec for "credential rotation workflow" → SWAMP 
             models for vault, rotation schedules, audit logging

4️⃣  With Superpowers:
    Feature development with cloud integration
    ↓ feature needs infrastructure queries ↓
    SWAMP models provide infrastructure layer
    
    Example: UI for EC2 management → Superpowers develops feature → 
             SWAMP models handle EC2 API interaction

WHEN TO USE SWAMP:
  ✓ Infrastructure automation (EC2, Kubernetes, cloud)
  ✓ Operational workflows (audits, credential rotation, fleet management)
  ✓ System administration tasks
  ✓ Agent-driven infrastructure management
  
  ✗ Pure development without infrastructure needs
  ✗ Web apps that don't touch infrastructure
  ✗ Simple CRUD applications

REPOSITORY: https://github.com/systeminit/swamp
```

### Step 4: Answer the Question

**"Why should I use X over Y?"**
```
BMAD-METHOD over Superpowers because:
• Complexity: Your system spans 4+ domains (architecture, data, auth, ops)
• Scale: Multi-agent team with specialized roles
• Enterprise: Governance and audit trails required
• Trade-off: Slower setup, but architectural guidance worth it
```

**"When would I NOT use this framework?"**
```
Don't use Superpowers when:
✗ You have 5+ autonomous agents coordinating (use PaperClip)
✗ System spans 4+ domains (use BMAD-METHOD)
✗ No time for design validation phase (use OpenSpec)
```

**"Which framework has the fastest time-to-code?"**
```
Ranked by speed:
1. OpenSpec (lightweight spec → quick implementation)
2. Superpowers (design → code phase is 1-2 weeks)
3. BMAD-METHOD (planning phase adds 2-4 weeks)
4. PaperClip (N/A - depends on agent setup, not linear)
```

## Comparison Data

### Quick Scoring Reference

**For Speed-focused projects:**
```
OpenSpec: 85/100  (lightest, fastest)
Superpowers: 80/100 (design-to-code is efficient)
BMAD-METHOD: 40/100 (planning overhead)
PaperClip: 30/100 (orchestration overhead)
```

**For Quality-focused projects:**
```
Superpowers: 95/100 (TDD built-in)
BMAD-METHOD: 90/100 (architectural rigor)
OpenSpec: 70/100 (spec quality, not test quality)
PaperClip: 60/100 (depends on agent quality)
```

**For Enterprise projects:**
```
BMAD-METHOD: 95/100 (governance, architecture, scale)
PaperClip: 90/100 (agents, budgets, org structure)
Superpowers: 60/100 (not designed for enterprise)
OpenSpec: 50/100 (too lightweight)
```

**For Multi-agent projects:**
```
PaperClip: 98/100 (built for multi-agent)
BMAD-METHOD: 70/100 (supports multi-agent, not optimized)
Superpowers: 40/100 (single-feature focused)
OpenSpec: 30/100 (spec for one thing at a time)
```

## Framework Strengths Ranked by Dimension

| Dimension | 🥇 1st | 🥈 2nd | 🥉 3rd | 4️⃣ 4th |
|-----------|--------|--------|--------|--------|
| Speed to code | OpenSpec | Superpowers | BMAD | Paperclip |
| TDD/Testing | Superpowers | BMAD | OpenSpec | Paperclip |
| Design validation | Superpowers | BMAD | OpenSpec | Paperclip |
| Enterprise scale | BMAD | Paperclip | Superpowers | OpenSpec |
| Spec clarity | OpenSpec | BMAD | Superpowers | Paperclip |
| Multi-agent | Paperclip | BMAD | OpenSpec | Superpowers |
| Governance | Paperclip | BMAD | Superpowers | OpenSpec |
| Team flexibility | Paperclip | BMAD | Superpowers | OpenSpec |

## Misconceptions to Clarify

**"Isn't BMAD-METHOD overkill for small projects?"**
Yes. Use Superpowers or OpenSpec for small features.

**"Can I switch frameworks mid-project?"**
Usually not cleanly. Start with right framework. Can combine: OpenSpec for spec → BMAD for architecture → Superpowers for features.

**"Is Paperclip for developers or product managers?"**
Both. It orchestrates agents, but humans oversee them.

**"Should I learn all 4 frameworks?"**
No. Pick one that matches your workflow. Know the others exist for different scenarios.

## Output Checklist

- [ ] Comparison shown clearly (table or side-by-side)
- [ ] Trade-offs highlighted
- [ ] Specific recommendation given
- [ ] Reasoning explained in 2-3 sentences
- [ ] Tool integration patterns shown (if relevant)
- [ ] User has confidence in decision

## Integration with Other Skills

After comparison, user may:
- Say "OK, use Superpowers" → Framework-selector applies it
- Ask for next step → Framework-selector guides first action
- Want to integrate SWAMP → Show integration pattern (in this skill)
- Still unsure → Offer to explain more or compare different frameworks
