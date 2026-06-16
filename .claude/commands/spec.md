---
description: Break down a user story from truckast-keystone into implementation tasks
argument-hint: [issue-number]
allowed-tools: Bash(gh issue view:*), Bash(gh pr create:*), Bash(gh pr edit:*), Bash(git checkout:*), Bash(git add:*), Bash(git commit:*), Bash(git push:*), Bash(git branch:*), Bash(git pull:*), Edit, Read, Write, Glob, Grep
---

# Story Breakdown Command

Break down user story #$ARGUMENTS from the **Truckast-AI-Dev/truckast-keystone** repository into actionable implementation tasks for the Next.js app.

---

## Pre-fetched Context

### Issue Data (JSON)
!`gh issue view $ARGUMENTS --repo Truckast-AI-Dev/truckast-keystone --json number,title,body,labels,state 2>&1 || echo "GH_ERROR: Failed to fetch issue #$ARGUMENTS"`

### Today's Date
!`date +%Y-%m-%d`

### Current Branch
!`git branch --show-current 2>&1`

---

## Step 1: Validate Pre-fetched Data

1. **Check for errors**: If you see `GH_ERROR`, stop and report the issue
2. **Verify issue exists**: Ensure the Issue Data JSON is valid
3. **Check issue has acceptance criteria**: Look for Gherkin scenarios in the body

## Step 2: Create Branch and Story Doc

### 2a: Create feature branch

```bash
git checkout main
git pull origin main
git checkout -b issue-$ARGUMENTS-{short-description}
```

Use a short kebab-case description from the issue title (2-4 words).

### 2b: Create story breakdown document

Create the file at `docs/stories/story-$ARGUMENTS.md` (create `docs/stories/` if it doesn't exist).

### 2c: Create draft PR

```bash
git add docs/stories/story-$ARGUMENTS.md
git commit -m "docs: add story breakdown for #$ARGUMENTS"
git push -u origin issue-$ARGUMENTS-{short-description}
gh pr create --draft --base main \
  --title "feat: {story-title}" \
  --body "Work in Progress — implements Truckast-AI-Dev/truckast-keystone#$ARGUMENTS"
```

## Step 3: Parse the Story Structure

Extract these key elements from the story body:

### Story Statement
- **As a** [user type]
- **I want** [goal]
- **So that** [benefit]

### Story Points & Rationale

### Design References
- Figma links, screenshots, visual layout descriptions
- Colour tokens and design system references

### Acceptance Criteria (Gherkin)
- Parse all `Scenario:` blocks
- Note the tags (@happy-path, @edge-case)
- Extract Given/When/Then steps

### Design System Tokens
- Extract all colour hex values mentioned
- Extract component specifications
- Reference `truckast-keystone/.claude/rules/design-system.md`

## Step 4: Generate Implementation Tasks

Create tasks organized by category:

### UI Component Tasks
From visual layout and design references:
- One task per distinct UI section/component
- Include exact Tailwind classes for colours (e.g. `bg-emerald-500` for #10B981)
- Include responsive breakpoints (mobile-first)
- Reference design system tokens

### Layout & Styling Tasks
- Page structure (sections, grid, flex)
- Responsive behaviour (mobile, tablet, desktop)
- Dark mode variants (if applicable)
- Animations/transitions

### State & Interaction Tasks
From Gherkin scenarios:
- useState/useReducer definitions
- Event handlers
- Form validation (if applicable)
- Client-side logic

### Navigation & Routing Tasks
- New pages in `src/app/`
- Links between pages
- Active states

### Testing Tasks
From Gherkin scenarios:
- One test per scenario
- Tag with @happy-path, @edge-case
- Use Playwright for E2E or Vitest for unit tests

### Accessibility Tasks
- Semantic HTML elements
- ARIA labels
- Keyboard navigation
- Colour contrast checks

## Step 5: Populate Story Document

Write the story document at `docs/stories/story-$ARGUMENTS.md` with this format:

```markdown
# Story #$ARGUMENTS — {Title}

**Points:** {points} | **Priority:** {priority} | **Platform:** Web
**Branch:** issue-$ARGUMENTS-{description}
**PR:** {pr-url}
**Source:** Truckast-AI-Dev/truckast-keystone#{issue-number}

---

## Story

**As a** {user-type}
**I want** {goal}
**So that** {benefit}

---

## Design References

{Figma links, visual layout, design tokens table}

---

## Tasks

### UI Components
- [ ] {task description — include specific Tailwind classes, colours}
- [ ] {task}

### Layout & Styling
- [ ] {task}

### State & Interactions
- [ ] {task}

### Navigation & Routing
- [ ] {task}

### Testing
- [ ] {test scenario}

### Accessibility
- [ ] Semantic HTML elements used
- [ ] All images have alt text
- [ ] Interactive elements are keyboard accessible
- [ ] Colour contrast meets WCAG AA

### Code Quality
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)

### Final Verification
- [ ] Visual matches design reference
- [ ] Responsive on mobile (< 768px)
- [ ] Responsive on tablet (768px - 1024px)
- [ ] Responsive on desktop (> 1024px)
- [ ] No console errors
- [ ] Ready for review

---

## Acceptance Criteria

```gherkin
{paste full Gherkin scenarios verbatim}
```
```

## Step 6: Commit and Push

```bash
git add docs/stories/story-$ARGUMENTS.md
git commit -m "docs: complete story breakdown for #$ARGUMENTS

- Populated all task sections from user story
- Added design system references and acceptance criteria
- Ready for implementation

Co-Authored-By: Claude <noreply@anthropic.com>"
git push
```

## Step 7: Update PR Body

Update the draft PR with full task list:

```bash
gh pr edit --body "## Story

**{story-title}**

> **As a** {user-type}
> **I want** {goal}
> **So that** {benefit}

Implements Truckast-AI-Dev/truckast-keystone#$ARGUMENTS

## Design Tokens

| Element | Value |
|---------|-------|
{token table from story}

## Tasks

### UI Components
{checkboxes}

### Layout & Styling
{checkboxes}

### State & Interactions
{checkboxes}

### Testing
{checkboxes}

### Code Quality
- [ ] TypeScript clean
- [ ] ESLint passes
- [ ] Build succeeds

### Final Verification
- [ ] Visual matches design
- [ ] Responsive on all breakpoints
- [ ] Ready for review

## Acceptance Criteria

\`\`\`gherkin
{scenarios}
\`\`\`

---
Full breakdown: \`docs/stories/story-$ARGUMENTS.md\`"
```

## Step 8: Report

Display:
1. **PR URL**
2. **Branch name**
3. **Story doc path**
4. Summary of task counts by category
5. Any missing information that needs clarification

## Important Guidelines

- **Be thorough**: Extract ALL tasks, don't summarize
- **Be specific**: Include exact Tailwind classes, colour values, spacing
- **Preserve Gherkin**: Copy acceptance criteria verbatim
- **Map colours to Tailwind**: e.g. `#10B981` → `bg-emerald-500`, `#F97316` → `bg-orange-500`
- **Mobile-first**: Always specify responsive behaviour
- **Reference design system**: All tokens from `truckast-keystone/.claude/rules/design-system.md`
