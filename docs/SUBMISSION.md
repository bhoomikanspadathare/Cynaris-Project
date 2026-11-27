# Submission Checklist

Before submitting, verify every item below.

## 1. Build health

- [ ] `npx tsc --noEmit` exits silently
- [ ] `npm test` → all 21 tests pass
- [ ] `npm run build` → `✓ built in X.XXs`
- [ ] `npm run dev` → app loads at http://localhost:5173

## 2. Files present

Run these checks:

```bash
dir README.md CONTRIBUTING.md CHANGELOG.md PEER_REVIEW.md PROJECT_PROGRESS.md
dir docs\ARCHITECTURE.md docs\ACCESSIBILITY.md docs\SCREENSHOTS.md docs\PRESENTATION.md docs\SUBMISSION.md
dir docs\screenshots