# Framework Router + SWAMP Integration Map

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRAMEWORK ROUTER                              │
│                                                                  │
│  Task Description → Analyze → Score → Recommend Framework       │
└─────────────────────┬───────────────────────────────────────────┘
                      │
          ┌───────────┼───────────┬───────────┬───────────┐
          │           │           │           │           │
          ▼           ▼           ▼           ▼           ▼
      BMAD-METHOD  Superpowers  OpenSpec  PaperClip   SWAMP
      (42.1k⭐)   (150k⭐)     (37.7k⭐) (46.6k⭐)   (40⭐)
          │           │           │           │           
          └─────────┬─────────────┴───────┬───────────┘
                    │                     │
                    ▼                     ▼
            (DEV FRAMEWORKS)        (OPERATIONAL TOOL)
            Select 1                 Integrate as needed
```

## Integration Patterns

### Pattern 1: Architecture + Ops
```
BMAD-METHOD (Planning & Architecture)
       ↓
   Identify operational needs
       ↓
   SWAMP (Models, Definitions, Workflows)
```

**When:** Enterprise system needs infrastructure automation
**Example:** Microservices system with auto-deployment

---

### Pattern 2: Feature + Integration
```
Superpowers (Feature Development + TDD)
       ↓
   Feature requires cloud/system integration
       ↓
   SWAMP (Models for infrastructure queries)
```

**When:** Building feature that interacts with external systems
**Example:** UI that manages AWS resources

---

### Pattern 3: Spec + Execution
```
OpenSpec (Requirements Clarity)
       ↓
   Spec includes operational automation
       ↓
   SWAMP (Execution models & workflows)
```

**When:** Lightweight spec for operational tasks
**Example:** DNS audit workflow with automation

---

### Pattern 4: Orchestration + Ops
```
PaperClip (Agent Orchestration)
       ↓
   Multi-agent company needs operations
       ↓
   SWAMP (Agent-driven automation)
```

**When:** Autonomous agents managing infrastructure
**Example:** DevOps company running 24/7

---

## Router Output Example with SWAMP

```
You: "Build automated infrastructure audit + alerting system"

Router Analysis:
  Complex architecture + operational workflows detected
  
SCORES:
  BMAD-METHOD    │████████████████████│ 87%
     └─ Architecture + enterprise scale
  OpenSpec       │████████████░░░░░░░░│ 72%
     └─ Lightweight spec also fits
  PaperClip      │████████████░░░░░░░░│ 68%
     └─ Multi-agent orchestration possible
  Superpowers    │██████░░░░░░░░░░░░░░│ 52%
     └─ Less emphasis on ops automation

═══════════════════════════════════════════════════════════════════
✨ RECOMMENDED: BMAD-METHOD
   Confidence: 87%

   → HIGH CONFIDENCE AUTO-SELECT
   → Repository: https://github.com/bmad-code-org/BMAD-METHOD
   → Next: Start with architecture phase
   
   Compatible Tools:
   ⚙️  SWAMP
       → Use when: Infrastructure automation, operational workflows, system management
       → Example: Build operational layer: model infrastructure, define workflows, run audits
       → Pattern: BMAD for architecture → SWAMP for operational automation
       → Repo: https://github.com/systeminit/swamp
═══════════════════════════════════════════════════════════════════
```

---

## Decision Flow with SWAMP

```
START: Describe your task
│
├─ "Run multi-agent ops 24/7"
│  └─ PAPERCLIP + SWAMP for operations
│
├─ "Complex enterprise system"
│  └─ BMAD-METHOD + SWAMP if ops needed
│
├─ "New feature with cloud integration"
│  └─ SUPERPOWERS + SWAMP for infrastructure
│
├─ "Lightweight spec for workflow"
│  └─ OPENSPEC + SWAMP for execution
│
└─ "Pure development, no ops"
   └─ Framework alone (no SWAMP)
```

---

## SWAMP Compatibility Matrix

| Framework | SWAMP Fit | Common Use Case | Integration Complexity |
|-----------|-----------|-----------------|------------------------|
| BMAD-METHOD | ⭐⭐⭐⭐⭐ | Enterprise + ops | High (full architecture) |
| Superpowers | ⭐⭐⭐⭐ | Feature + cloud API | Medium (feature-scoped) |
| OpenSpec | ⭐⭐⭐⭐ | Spec + automation | Medium (spec-driven) |
| PaperClip | ⭐⭐⭐⭐⭐ | Autonomous agents + ops | High (org-wide) |

---

## File Structure

```
framework-router/
├── README.md                       # Main documentation
├── CHANGELOG.md                    # Version history
├── CONTRIBUTING.md                 # Contribution guidelines
├── LICENSE                         # MIT license
├── package.json                    # npm metadata
├── framework_router.js             # CLI router tool
├── framework_routing_config.json   # Config + compatible tools
├── framework_routing_system_prompt.py  # Claude system prompt
└── SWAMP_INTEGRATION.md            # This file
```

---

## How Router Detects SWAMP Need

Router looks for keywords/signals:
- "infrastructure" → SWAMP compatible
- "automation" + "workflow" → SWAMP compatible
- "operations" / "ops" → SWAMP compatible
- "EC2, Kubernetes, cloud" → SWAMP compatible
- "audit, credential, rotation" → SWAMP compatible
- "24/7 execution" + multi-agent → SWAMP compatible

If detected, router displays SWAMP in "Compatible Tools" section.

---

## Getting Started

### Step 1: Route Your Task
```bash
node framework_router.js "Build infrastructure audit + alerting"
```

### Step 2: Read Framework Recommendation
Look for framework + compatible tools section

### Step 3: Clone Framework Repo
```bash
git clone https://github.com/bmad-code-org/BMAD-METHOD.git
cd BMAD-METHOD
```

### Step 4: If SWAMP Needed, Clone It Too
```bash
git clone https://github.com/systeminit/swamp.git
cd swamp
swamp repo init
```

### Step 5: Integrate in Claude Code
Start Claude Code in framework repo, tell it about SWAMP need

---

## Key Insight

**SWAMP is not a framework choice—it's a tool that enhances framework execution.**

Think of it this way:
- **Frameworks** (BMAD, Superpowers, OpenSpec, PaperClip) = How to organize development
- **SWAMP** = How to execute operational automation within that development

They work together, not as alternatives.

---

**Questions?** Check README.md or CONTRIBUTING.md
