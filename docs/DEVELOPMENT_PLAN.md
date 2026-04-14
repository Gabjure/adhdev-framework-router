# Framework Router - Development Plan

## Analysis of Your Priorities

### ✅ HIGH PRIORITY (Clear Interest)

**1. Claude Code Skills** (Highest leverage)
- **Why:** Solves UX friction—router becomes native to your workflow
- **Impact:** High—turns framework-router from external tool into integrated assistant
- **Effort:** Medium (5-8 skills, markdown-based)
- **Fit:** Perfect for your Claude Code + Cowork usage

**2. Compatible Tools Expansion** (Strategic growth)
- **Why:** Unlocks flexibility—users adapt router to their stack
- **Impact:** Medium-High—makes router adaptable, not rigid
- **Effort:** Low-Medium per tool (config + docs)
- **Fit:** Complements current SWAMP integration pattern

**3. Framework Comparison Tool** (Decision confidence)
- **Why:** Removes ambiguity—users see exactly why one framework beats another
- **Impact:** Medium—increases confidence in routing decisions
- **Effort:** Medium (JSON data + comparison UI in CLI)
- **Fit:** Answers "why not X?" questions directly

---

### 🤔 MEDIUM PRIORITY (Uncertain)

**4. Scoring Customization**
- **Concern:** Adds complexity vs. benefit
- **Question:** Do *you* need this, or users in general?
- **Alternative:** Start with preset "profiles" (Speed-First, Quality-First, etc.) instead of full customization
- **Recommendation:** Skip for v1, revisit if users request it

**5. Framework Templates**
- **Concern:** Scope creep—each framework has own structure
- **Question:** Do you want to scaffold projects, or just recommend framework?
- **Risk:** Templates go stale as frameworks evolve
- **Alternative:** Link to framework's own quickstart instead of bundling
- **Recommendation:** Skip for v1, can add later as lightweight README links

**6. SWAMP Integration Expansion**
- **Concern:** SWAMP already well-covered; expanding it bloats router scope
- **Question:** More documentation, or actual integration code?
- **Alternative:** Let SWAMP users explore SWAMP docs; router just points them
- **Recommendation:** Keep integration lightweight, don't expand until users request

---

### ❌ SKIP (Right call)
**Web UI:** CLI is faster to iterate on, better fits your workflow (Claude Code, terminal-based).

---

## Proposed Sequenced Plan

### **Phase 1: Claude Code Skills** (1-2 weeks)
Make router native to your workflow.

**Deliverables:**
- `framework-selector` skill — Detects task type, recommends framework
- `framework-compare` skill — Compare 2-3 frameworks side-by-side
- `swamp-check` skill — Suggests SWAMP if task needs ops automation
- `compatible-tools-explain` skill — Deep dive into a tool's integration

**Why first:** Removes friction, makes router *always available* in Claude Code.

**Output:** `.claude/skills/` folder with 4 skills.

---

### **Phase 2: Compatible Tools Expansion** (1 week)
Add 3-5 new tools to round out the ecosystem.

**Candidates to evaluate:**
- **MCP Servers** (GitHub, Slack, Google Calendar, Gmail, Notion, etc.)
  - *Integration point:* Tools available within each framework
  - *Example:* "BMAD + GitHub MCP for repo management"
  
- **Deployment tools** (Vercel, Railway, Fly.io, etc.)
  - *Integration point:* Post-development, where to ship
  - *Example:* "Superpowers → Deploy with Vercel"
  
- **Testing frameworks** (Vitest, Jest, Playwright, etc.)
  - *Integration point:* Align with Superpowers TDD focus
  - *Example:* "Superpowers recommends Vitest for unit tests"
  
- **Data tools** (Supabase, Firebase, Prisma, etc.)
  - *Integration point:* Infrastructure/data layer
  - *Example:* "PaperClip + Supabase for agent persistence"

**Deliverables:**
- Updated `framework_routing_config.json` with 5+ tools
- `COMPATIBLE_TOOLS.md` documenting each integration
- Updated README with tool matrix

**Why second:** Builds on SWAMP pattern, low effort, high flexibility for users.

---

### **Phase 3: Framework Comparison Tool** (1-2 weeks)
Answer "why this framework over that one?"

**Deliverables:**
- `framework-compare.js` CLI tool
  - Compare any 2-4 frameworks side-by-side
  - Show scoring breakdown per factor
  - Highlight trade-offs
  
- Comparison data JSON
  - Cost (setup, learning curve)
  - Speed to first working code
  - Team size ideal
  - Long-term maintenance
  
- CLI output example:
```
Compare: BMAD-METHOD vs Superpowers

                    BMAD    Super   Winner
Complexity          ⭐⭐⭐⭐⭐ ⭐⭐⭐   BMAD
Speed to code       ⭐⭐    ⭐⭐⭐⭐⭐ Super
Design validation   ⭐⭐⭐⭐ ⭐⭐⭐⭐⭐ Super
TDD focus           ⭐⭐    ⭐⭐⭐⭐⭐ Super
Enterprise ready    ⭐⭐⭐⭐⭐ ⭐⭐⭐   BMAD
Team coordination   ⭐⭐⭐⭐⭐ ⭐⭐⭐⭐ BMAD

Recommendation: Choose BMAD if enterprise scale + design critical.
               Choose Super if feature speed + quality critical.
```

**Why third:** Builds on existing data, high confidence decision tool.

---

## Sequence Rationale

### Why Claude Code Skills First?
1. Highest leverage—makes router *always available*
2. Unblocks your daily workflow
3. Foundation for the other tools
4. Fastest feedback loop (test in Claude Code immediately)

### Why Compatible Tools Second?
1. Quick wins—reuse existing config pattern
2. Doesn't depend on anything else
3. Users can immediately benefit
4. Sets up comparison tool data

### Why Comparison Tool Third?
1. Depends on solidified framework definitions
2. Best as capstone—answers remaining questions
3. Natural fit after users understand frameworks

---

## What We Skip (For Now)

| Feature | Reason | When to Revisit |
|---------|--------|-----------------|
| Scoring Customization | Adds complexity; presets work better | User requests + clear use case |
| Framework Templates | Scope creep; frameworks provide quickstarts | User demand for scaffolding |
| SWAMP Expansion | Already well-integrated; keep lightweight | When users build SWAMP workflows |
| Web UI | CLI faster + fits your workflow | Team grows; sharing becomes priority |

---

## Effort Estimate

| Phase | Component | Effort | Timeline |
|-------|-----------|--------|----------|
| 1 | framework-selector skill | Low-Medium | 3-4 hrs |
| 1 | framework-compare skill | Low-Medium | 3-4 hrs |
| 1 | Skill testing (8 test cases) | Low | 1-2 hrs |
| 2 | Tool evaluation & config | Low | 2-3 hrs |
| 2 | Documentation | Low-Medium | 2-3 hrs |
| 3 | Comparison logic | Low-Medium | 3-4 hrs |
| 3 | Data + testing | Low | 2-3 hrs |
| **Total** | | | **~16-22 hrs** |

Note: Consolidated from 4 skills to 2, reducing effort by ~4-6 hours.

---

## Phase 1 Deep Dive: Claude Code Skills

### 2 Consolidated Skills (Not 4)

**Skill 1: `framework-selector`**
- Detects task type → recommends framework
- **Includes SWAMP check** (no separate skill needed)
- Analyzes scope, workflow, team signals
- Shows confidence score + reasoning
- Suggests next step
- Integration: SWAMP compatibility built-in

**Skill 2: `framework-compare`**
- Compare 2-4 frameworks side-by-side
- Show scoring breakdown + trade-offs
- **Includes compatible tools explanation** (no separate skill needed)
- Answer "why not X?" questions directly
- Explain integration patterns (e.g., BMAD + SWAMP)
- Tool deep-dives (ask about SWAMP, get full details)

---

### Why Consolidation Works

| Old Plan | New Plan | Benefit |
|----------|----------|---------|
| 4 separate skills | 2 consolidated skills | Simpler, cleaner UX |
| `framework-selector` | + SWAMP check | Built-in, not separate |
| `swamp-check` | (removed) | Less friction |
| `framework-compare` | + tool explanations | One place for all details |
| `compatible-tools-explain` | (removed) | No redundancy |

**Result:** User experience is simpler—2 skills instead of 4, but same power.

---

### Skill Interaction Flow

```
User describes task
    ↓
framework-selector skill activates
    ├─ Analyzes task
    ├─ Recommends framework
    ├─ Checks SWAMP compatibility ⬅️ Built-in
    └─ Suggests next step
    
User asks "compare X and Y"
    ↓
framework-compare skill activates
    ├─ Shows side-by-side scores
    ├─ Explains trade-offs
    ├─ Shows integration patterns ⬅️ Built-in (e.g., SWAMP)
    └─ Explains any tool in detail ⬅️ Built-in
```

---

## Phase 1 Implementation

### Skills Structure

```
.claude/skills/
├── framework-selector/
│   └── SKILL.md
│       ├── Purpose: Route task to framework + detect SWAMP
│       ├── Step 1: Analyze task (scope, workflow, team)
│       ├── Step 2: Score frameworks (0-100)
│       ├── Step 3: Present recommendation (high/moderate/low confidence)
│       ├── Step 4: Check for SWAMP (if infrastructure/ops detected)
│       └── Examples (clear feature, enterprise+ops, uncertain)
│
└── framework-compare/
    └── SKILL.md
        ├── Purpose: Compare frameworks + explain tools
        ├── Step 1: Identify comparison type (framework vs framework, tool, feature)
        ├── Step 2: Build comparison data (matrix, scoring)
        ├── Step 3: Format output (side-by-side, tool deep-dive)
        ├── Step 4: Answer the question (trade-offs, misconceptions)
        └── Data: All frameworks ranked by dimension
```

### Testing Strategy (Claude.ai)

For each skill, run 3-4 test prompts:

**framework-selector tests:**
1. Clear feature task ("build dark mode toggle with TDD")
2. Enterprise + ops task ("automated infrastructure audit system")
3. Uncertain/vague task ("help me organize a side project")
4. Multi-agent task ("run 5 agents autonomously, 24/7")

**framework-compare tests:**
1. Framework vs framework ("compare Superpowers vs BMAD")
2. Tool explanation ("tell me about SWAMP")
3. Feature-based ("which framework is best for TDD?")
4. Trade-offs ("why not use Superpowers for enterprise?")

### Evaluation (No quantitative benchmarking needed)

Per skill-creator docs for Claude.ai:
- Run each test prompt manually
- Check if skill output is clear + actionable
- Verify recommendations align with expected results
- Ask: "Does this feel natural?" after each run
- Iterate if needed

---

---

## Success Metrics

### Phase 1 (2 Skills)
✅ Both skills discoverable in Claude Code
✅ Skills trigger correctly on relevant prompts
✅ Recommendations match expected output
✅ SWAMP detection works in framework-selector
✅ Comparisons are clear + actionable in framework-compare
✅ Tool explanations (SWAMP, etc.) integrated seamlessly
✅ Usage feels natural (not clunky)

### Phase 2 (Tools)
✅ 5+ compatible tools documented
✅ Each tool shows integration pattern
✅ Config is clean + maintainable
✅ Users can easily add more tools

### Phase 3 (Comparison)
✅ Comparison output is clear + actionable
✅ Users can make confident framework decisions
✅ Trade-offs are visible
✅ Reasons for recommendations are transparent

---

## Next Steps

1. **Approve this plan** — Does this direction feel right?
2. **Start Phase 1** — Build the 4 Claude Code skills
3. **Test in Claude Code** — Verify skills work in practice
4. **Move to Phase 2** — Expand compatible tools
5. **Finish with Phase 3** — Add comparison tool

**Ready to start Phase 1?**
