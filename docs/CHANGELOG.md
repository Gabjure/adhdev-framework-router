# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-13

### Added

- Initial framework router with 4 frameworks: BMAD-METHOD, Superpowers, OpenSpec, PaperClip
- CLI tool (`framework_router.js`) for command-line routing
- Confidence-based routing system (high ≥75%, moderate 50-74%, low <50%)
- Scoring matrix with 50+ decision factors
- System prompt for Claude Code CLI / Cowork auto-routing
- Comprehensive configuration file with routing rules
- Full documentation with examples and decision tree
- Project setup: package.json, LICENSE (MIT), .gitignore, CONTRIBUTING.md

### Features

- **Automatic routing:** Analyzes task descriptions and recommends framework
- **Confidence scoring:** Shows % confidence for recommended framework
- **Alternative suggestions:** Offers 2-3 other frameworks if confidence is moderate
- **Detailed explanations:** Why each framework scores as it does
- **Quick reference:** Includes strengths, best_for, and keywords for each framework
- **Multi-integration:** Works in Claude Code, Cowork, and CLI

### Technical Details

- Built with Node.js and Anthropic Claude API
- Uses claude-opus-4-20250805 for analysis
- JSON-based configuration for easy customization
- Scoring factors weighted by complexity, team size, autonomy, etc.

---

## [Unreleased]

### Planned

- Support for routing to custom frameworks
- Historical routing analytics
- Team-based routing preferences
- Integration with GitHub projects
- Web UI for visual routing
- Batch routing for multiple tasks
- Feedback loop to improve scoring

---

**Maintained by:** Gabi Pardo de Andrade Aljure
**Repository:** https://github.com/gabi/framework-router
**License:** MIT
