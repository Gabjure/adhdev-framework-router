# Contributing to Framework Router

Thanks for interest in contributing! Here's how:

## Setup

```bash
git clone https://github.com/gabi/framework-router.git
cd framework-router
npm install
```

## Development

Test the router:
```bash
npm run route "your task description"
```

## Making Changes

1. **Scoring factors** → Edit `framework_routing_config.json`
2. **Routing logic** → Edit `framework_router.js`
3. **System prompt** → Edit `framework_routing_system_prompt.py`
4. **Documentation** → Edit `README.md`

## Submitting Changes

1. Create a branch: `git checkout -b feature/your-change`
2. Make changes
3. Test: `npm run route "test case"`
4. Commit: `git commit -m "describe change"`
5. Push: `git push origin feature/your-change`
6. Open a PR

## Adding a New Framework

To add a 5th framework:

1. Add to `frameworks` object in `framework_routing_config.json`
2. Add scoring factors
3. Update `analyzeTask()` in `framework_router.js`
4. Test with: `npm run route "task for new framework"`
5. Update README with framework details

## Reporting Issues

Open a GitHub issue with:
- Task description that misrouted
- Framework recommended
- Framework you expected
- Why you expected it

## Questions?

Open a discussion or reach out to the maintainer.

---

**Thanks for helping improve the router!**
