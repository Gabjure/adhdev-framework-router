#!/usr/bin/env node

/**
 * Framework Router
 * Routes AI development tasks to the best framework: BMAD-METHOD, Superpowers, OpenSpec, or PaperClip
 * 
 * Assumptions:
 * - User describes their task/idea in a fresh chat
 * - Router analyzes and recommends framework + confidence %
 * - If confidence is high (>75%), auto-select; otherwise offer choices
 */

const Anthropic = require("@anthropic-ai/sdk");

const frameworks = {
  BMAD_METHOD: {
    name: "BMAD-METHOD",
    url: "https://github.com/bmad-code-org/BMAD-METHOD",
    strengths: [
      "Scale-adaptive intelligence (bug fixes → enterprise systems)",
      "12+ specialized domain agents (PM, Architect, Developer, UX, Scrum Master)",
      "Structured workflows across analysis, planning, architecture, implementation",
      "Complete lifecycle from brainstorming to deployment",
      "Party Mode for multi-agent collaboration",
    ],
    best_for: [
      "Complex full-cycle projects with multiple domains",
      "Projects requiring deep planning and architectural decisions",
      "Teams that need specialized agents for different roles",
      "Enterprise-scale systems with comprehensive lifecycle management",
      "When you need help deciding what's next (bmad-help skill)",
    ],
    keywords: [
      "enterprise",
      "architecture",
      "planning",
      "domain",
      "lifecycle",
      "complexity",
      "scale",
    ],
    compatible_tools: {
      SWAMP: {
        name: "SWAMP",
        url: "https://github.com/systeminit/swamp",
        use_when:
          "Infrastructure automation, operational workflows, system management",
        example:
          "Build operational layer: model infrastructure, define workflows, run audits",
        integration_pattern:
          "BMAD for architecture → SWAMP for operational automation",
      },
    },
  },

  SUPERPOWERS: {
    name: "Superpowers",
    url: "https://github.com/obra/superpowers",
    strengths: [
      "Socratic design refinement (brainstorming skill)",
      "Test-driven development (RED-GREEN-REFACTOR)",
      "Subagent-driven development with two-stage review",
      "Systematic debugging and code review",
      "Git worktrees for parallel development",
    ],
    best_for: [
      "Feature development with structured design-first approach",
      "Teams that prioritize TDD and code quality",
      "Iterative development with subagent collaboration",
      "Projects where design validation before coding is critical",
      "When parallel branch development is needed",
    ],
    keywords: [
      "design",
      "feature",
      "tdd",
      "testing",
      "code quality",
      "review",
      "git",
      "subagent",
    ],
    compatible_tools: {
      SWAMP: {
        name: "SWAMP",
        url: "https://github.com/systeminit/swamp",
        use_when:
          "Feature depends on infrastructure/system operations (e.g., EC2 management UI)",
        example:
          "Build feature that queries cloud resources: spec → design → SWAMP models for infrastructure",
        integration_pattern:
          "Superpowers for feature development → SWAMP for system integration",
      },
    },
  },

  OPENSPEC: {
    name: "OpenSpec",
    url: "https://github.com/Fission-AI/OpenSpec/",
    strengths: [
      "Spec-driven development (SDD) with artifacts",
      "Proposal → specs → design → tasks workflow",
      "Fluid iteration, no rigid phase gates",
      "Works with 20+ AI assistants",
      "Dashboard for tracking changes",
    ],
    best_for: [
      "Projects where spec clarity before code matters",
      "Lightweight spec documentation without ceremony",
      "Multi-tool environments (Claude, Cursor, Copilot, etc.)",
      "Brownfield + greenfield projects",
      "When you need iterative spec refinement",
    ],
    keywords: [
      "spec",
      "proposal",
      "specification",
      "sdd",
      "lightweight",
      "dashboard",
      "change",
    ],
    compatible_tools: {
      SWAMP: {
        name: "SWAMP",
        url: "https://github.com/systeminit/swamp",
        use_when:
          "Spec includes operational automation (workflows, infrastructure, system management)",
        example:
          "Spec for DNS audit workflow: proposal → specs → design → SWAMP models/definitions",
        integration_pattern:
          "OpenSpec for requirements clarity → SWAMP for execution models",
      },
    },
  },

  PAPERCLIP: {
    name: "PaperClip",
    url: "https://github.com/paperclipai/paperclip",
    strengths: [
      "Multi-agent orchestration and company simulation",
      "Org chart, budgets, governance, goal alignment",
      "Cost control per agent with budget enforcement",
      "Autonomous 24/7 execution with heartbeats",
      "Full audit trail and immutable ticket system",
    ],
    best_for: [
      "Multiple coordinated AI agents running autonomously",
      "Business/company simulation with agents as employees",
      "Long-running autonomous workflows with cost limits",
      "Projects needing governance, approval gates, role hierarchies",
      "Portfolio management of multiple autonomous projects",
    ],
    keywords: [
      "multi-agent",
      "orchestration",
      "autonomous",
      "budget",
      "governance",
      "company",
      "heartbeat",
      "portfolio",
      "24/7",
    ],
    compatible_tools: {
      SWAMP: {
        name: "SWAMP",
        url: "https://github.com/systeminit/swamp",
        use_when:
          "Multi-agent company needs operational automation (infrastructure, systems, workflows)",
        example:
          "Autonomous DevOps team: PaperClip orchestrates agents → SWAMP models/workflows for infrastructure",
        integration_pattern:
          "PaperClip for org orchestration + agent coordination → SWAMP for operational execution",
      },
    },
  },
};

async function analyzeTask(taskDescription) {
  const client = new Anthropic();

  const systemPrompt = `You are a framework selection expert. Analyze the user's task and score it against these 4 frameworks:

1. **BMAD-METHOD** (42.1k stars): Enterprise-scale, multi-domain agent teams, complete lifecycle, architectural depth
2. **Superpowers** (150k stars): Feature-driven TDD, design-first, subagent review cycles, code quality focus
3. **OpenSpec** (37.7k stars): Spec-driven lightweight, proposal→specs→design→tasks, multi-tool compatible
4. **PaperClip** (46.6k stars): Multi-agent orchestration, autonomous companies, budget/governance, 24/7 execution

Respond ONLY with valid JSON (no preamble, no markdown fences):
{
  "analysis": "2-3 sentence understanding of what they're building",
  "scores": {
    "BMAD_METHOD": { "score": 0-100, "reasoning": "why this matches or doesn't" },
    "SUPERPOWERS": { "score": 0-100, "reasoning": "why this matches or doesn't" },
    "OPENSPEC": { "score": 0-100, "reasoning": "why this matches or doesn't" },
    "PAPERCLIP": { "score": 0-100, "reasoning": "why this matches or doesn't" }
  },
  "recommendation": "Framework name with highest score",
  "confidence": 0-100,
  "next_step": "What the user should do (1 sentence)"
}`;

  const response = await client.messages.create({
    model: "claude-opus-4-20250805",
    max_tokens: 1024,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Task description: "${taskDescription}"`,
      },
    ],
  });

  const content = response.content[0].text;

  try {
    return JSON.parse(content);
  } catch (e) {
    console.error("Failed to parse AI response:", e);
    console.error("Raw response:", content);
    throw new Error("Failed to parse framework analysis");
  }
}

function displayResults(analysis) {
  console.log("\n" + "=".repeat(70));
  console.log("FRAMEWORK ROUTING ANALYSIS");
  console.log("=".repeat(70));

  console.log("\n📊 ANALYSIS:");
  console.log(`   ${analysis.analysis}\n`);

  console.log("SCORES:");
  const sorted = Object.entries(analysis.scores)
    .sort(([, a], [, b]) => b.score - a.score)
    .forEach(([fw, data]) => {
      const framework = frameworks[fw];
      const bar = "█".repeat(Math.floor(data.score / 5));
      const empty = "░".repeat(20 - Math.floor(data.score / 5));
      console.log(`  ${framework.name.padEnd(16)} │${bar}${empty}│ ${data.score}%`);
      console.log(`     └─ ${data.reasoning}`);
    });

  const topFramework = frameworks[analysis.recommendation];
  console.log("\n" + "=".repeat(70));
  console.log(`✨ RECOMMENDED: ${topFramework.name}`);
  console.log(`   Confidence: ${analysis.confidence}%\n`);

  if (analysis.confidence >= 75) {
    console.log("   → HIGH CONFIDENCE AUTO-SELECT");
    console.log(`   → Repository: ${topFramework.url}`);
    console.log(`   → Next: ${analysis.next_step}`);
  } else {
    console.log("   → MODERATE CONFIDENCE - REVIEW OPTIONS BELOW");
    console.log(`   → Repository: ${topFramework.url}`);
    console.log(`\n   Other strong options:`);
    Object.entries(analysis.scores)
      .sort(([, a], [, b]) => b.score - a.score)
      .slice(1, 3)
      .forEach(([fw, data]) => {
        const framework = frameworks[fw];
        console.log(`      • ${framework.name} (${data.score}%)`);
      });
  }

  console.log("\n" + "=".repeat(70));
  console.log("FRAMEWORK DETAILS");
  console.log("=".repeat(70));

  Object.entries(analysis.scores).forEach(([fw, data]) => {
    const framework = frameworks[fw];
    console.log(`\n${framework.name.toUpperCase()} (${data.score}%)`);
    console.log(`  Strengths:`);
    framework.strengths.forEach((s) => console.log(`    • ${s}`));
    console.log(`  Best for:`);
    framework.best_for.forEach((b) => console.log(`    • ${b}`));
    
    if (framework.compatible_tools && Object.keys(framework.compatible_tools).length > 0) {
      console.log(`  Compatible Tools:`);
      Object.entries(framework.compatible_tools).forEach(([toolKey, tool]) => {
        console.log(`    ⚙️  ${tool.name}`);
        console.log(`        → Use when: ${tool.use_when}`);
        console.log(`        → Example: ${tool.example}`);
        console.log(`        → Pattern: ${tool.integration_pattern}`);
        console.log(`        → Repo: ${tool.url}`);
      });
    }
  });

  console.log("\n" + "=".repeat(70) + "\n");
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log("Usage: node framework_router.js '<task description>'");
    console.log('\nExample: node framework_router.js "Build a e-commerce platform with async order processing"');
    process.exit(1);
  }

  const taskDescription = args.join(" ");

  console.log("\n🤖 Analyzing task with Claude API...\n");

  const analysis = await analyzeTask(taskDescription);
  displayResults(analysis);
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exit(1);
});
