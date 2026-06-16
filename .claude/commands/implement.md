---
description: Implement tasks from a story breakdown with real-time PR updates
argument-hint: [issue-number]
allowed-tools: Bash(gh pr edit:*), Bash(gh pr view:*), Bash(npm run:*), Bash(npx:*), Bash(git add:*), Bash(git commit:*), Bash(git push:*), Bash(git status:*), Bash(git diff:*), Edit, Read, Write, Glob, Grep
---

# Implementation Command

Implement the tasks defined in the story breakdown document for issue #$ARGUMENTS.

---

## Pre-fetched Context

### Story Document
!`cat docs/stories/story-$ARGUMENTS.md 2>&1 || echo "ERROR: Story doc not found. Run /spec $ARGUMENTS first."`

### Git Status
!`git status --porcelain 2>&1`

### Current Branch
!`git branch --show-current 2>&1`

### PR Number
!`gh pr list --head "$(git branch --show-current)" --json number --jq '.[0].number' 2>&1 || echo "NO_PR"`

### Today's Date
!`date +%Y-%m-%d`

---

## Step 1: Validate Context

1. **Check for errors**: If you see `ERROR:`, tell the user to run `/spec $ARGUMENTS` first
2. **Verify branch**: Should be `issue-$ARGUMENTS-*`, not `main`
3. **Check PR exists**: Note the PR number for updates
4. **Scan tasks**: Count total `- [ ]` (pending) and `- [x]` (completed)
5. **Determine status**:
   - All `- [ ]` → `READY` (start from beginning)
   - Mix of `- [ ]` and `- [x]` → `IN_PROGRESS` (resume from first unchecked)
   - All `- [x]` → `COMPLETED` (report done)

## Step 2: Read Design System

Before implementing, read the design system for colour/token reference:

The Truckast design system tokens (from the keystone hub repo):

### Brand Colours → Tailwind Mapping
| Token | Hex | Tailwind Class |
|-------|-----|---------------|
| Primary Green | `#10B981` | `emerald-500` |
| Primary Dark | `#059669` | `emerald-600` |
| Primary Light | `#D1FAE5` | `emerald-100` |
| Accent Orange | `#F97316` | `orange-500` |
| Accent Amber | `#F59E0B` | `amber-500` |
| Electric Blue | `#3B82F6` | `blue-500` |
| Coral Pink | `#FB7185` | `rose-400` |
| Purple | `#8B5CF6` | `violet-500` |

### Neutral (Slate)
| Scale | Tailwind |
|-------|----------|
| /50 | `slate-50` |
| /100 | `slate-100` |
| /200 | `slate-200` |
| /300 | `slate-300` |
| /400 | `slate-400` |
| /500 | `slate-500` |
| /600 | `slate-600` |
| /700 | `slate-700` |
| /800 | `slate-800` |
| /900 | `slate-900` |

### Gradients
| Name | CSS |
|------|-----|
| Primary | `bg-gradient-to-br from-emerald-500 to-blue-500` |
| Warm | `bg-gradient-to-br from-orange-500 to-amber-500` |
| Cool | `bg-gradient-to-br from-blue-500 to-violet-500` |

**Always use Tailwind classes, never raw hex values in JSX.**

## Step 3: Implementation Loop

Implement tasks **in this category order**:

1. **UI Components** — Composables, components in `src/components/`
2. **Layout & Styling** — Page structure, responsive, grid/flex
3. **State & Interactions** — useState, handlers, form logic
4. **Navigation & Routing** — New pages in `src/app/`, links
5. **Testing** — Vitest unit tests or Playwright E2E
6. **Accessibility** — Semantic HTML, ARIA, keyboard nav
7. **Code Quality** — TypeScript, ESLint, build
8. **Final Verification** — Visual check, responsive, no errors

### For Each Category:

#### 3.1 Announce
Display: `## Starting [Category Name]` with pending task count.

#### 3.2 For Each Pending Task

1. **Announce**: Display the task being implemented
2. **Implement**: 
   - For component tasks: Create/modify files in `src/components/` or `src/app/`
   - For styling tasks: Use Tailwind utility classes, mobile-first (`sm:`, `md:`, `lg:`)
   - For state tasks: Use React hooks (useState, useReducer, useEffect)
   - For test tasks: Write in `__tests__/` or `*.test.tsx` files
   - For command tasks (like `npm run lint`): Run the command
3. **On Success**:
   - Edit story doc: Change `- [ ]` to `- [x]` for this task
   - Update PR body checkbox (see PR Update section)
4. **On Failure**:
   - Stop and ask: "Task '[description]' hit an issue: [error]"
   - Wait for user: Retry, Skip, or Abort
   - If Skip: Leave unchecked, note reason, continue
   - If Abort: Stop, report progress

#### 3.3 End of Category Commit

After completing all tasks in a category:

```bash
git add .
git commit -m "feat: implement [Category Name] for story #$ARGUMENTS

Completed tasks:
- [list completed tasks]

Co-Authored-By: Claude <noreply@anthropic.com>"
```

**Do NOT push after each category. Push only at the end (Step 6).**

#### 3.4 Progress Report
After each commit:
- Tasks completed in this category
- Overall progress (X/Y total)
- Any skipped tasks

## Step 4: Code Quality Checks

When reaching "Code Quality" category:

1. **TypeScript check**:
   ```bash
   npx tsc --noEmit
   ```
   Fix any type errors before proceeding.

2. **ESLint**:
   ```bash
   npm run lint
   ```
   Fix any lint errors.

3. **Build check**:
   ```bash
   npm run build
   ```
   Ensure build succeeds.

Mark each task complete as it passes.

## Step 5: Final Verification

When reaching "Final Verification":

1. **Visual match**: Compare implementation against the visual layout in the story doc
2. **Responsive check**: Verify mobile (< 768px), tablet, desktop layouts
3. **Console check**: No errors in browser console
4. **Start dev server** (if not running):
   ```bash
   npm run dev
   ```
   Report the URL for the user to visually verify.

## Step 6: Final Push and Completion

After ALL categories complete:

1. **Push all commits**:
   ```bash
   git push
   ```

2. **Mark PR ready** (if all tasks done):
   ```bash
   gh pr ready
   ```

3. **Display completion report**:

```markdown
## Implementation Complete

**Story**: #$ARGUMENTS - [Story Title]
**Branch**: [branch name]
**PR**: [PR URL]

### Summary
| Category | Completed | Total |
|----------|-----------|-------|
| UI Components | X | Y |
| Layout & Styling | X | Y |
| State & Interactions | X | Y |
| Navigation & Routing | X | Y |
| Testing | X | Y |
| Accessibility | X | Y |
| Code Quality | X | Y |
| Final Verification | X | Y |
| **Total** | **X** | **Y** |

### Commits Made
- feat: implement UI Components for #$ARGUMENTS
- feat: implement Layout & Styling for #$ARGUMENTS
- ...

### Skipped Tasks (if any)
- [task] - Reason: [reason]

### Next Steps
- [ ] Visual review by user
- [ ] Request code review
- [ ] Address review feedback
- [ ] Merge PR
```

---

## PR Update Strategy

After each task completion, update the PR body checkbox:

```bash
PR_NUM=$(gh pr list --head "$(git branch --show-current)" --json number --jq '.[0].number')
PR_BODY=$(gh pr view $PR_NUM --json body --jq '.body')
# Update the specific checkbox from [ ] to [x]
UPDATED=$(echo "$PR_BODY" | sed 's/- \[ \] TASK_DESCRIPTION/- [x] TASK_DESCRIPTION/')
gh pr edit $PR_NUM --body "$UPDATED"
```

**Important**: Escape special regex characters in task descriptions.

---

## Next.js Architecture Guidelines

### File Structure
```
src/
├── app/                    # App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 page
│   ├── login/
│   │   └── page.tsx        # Login page
│   └── signup/
│       └── page.tsx        # Signup page
├── components/             # Reusable components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── TextField.tsx
│   ├── Navbar.tsx
│   ├── ThemeToggle.tsx
│   └── index.ts            # Barrel export
└── lib/                    # Utilities, hooks
    └── utils.ts
```

### Component Pattern
```tsx
// TypeScript props interface
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'ghost';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

// Functional component with default props
export function Button({ variant = 'primary', children, onClick, className }: ButtonProps) {
  const variants = {
    primary: 'bg-emerald-500 hover:bg-emerald-600 text-white',
    secondary: 'border border-emerald-500 text-emerald-500 hover:bg-emerald-50',
    accent: 'bg-orange-500 hover:bg-orange-600 text-white',
    destructive: 'bg-red-500 hover:bg-red-600 text-white',
    ghost: 'text-slate-500 hover:bg-slate-100',
  };
  
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
```

### Rules
- **Server Components by default** — only add `'use client'` when needed (useState, onClick, etc.)
- **Tailwind only** — no custom CSS unless absolutely necessary
- **Mobile-first** — base styles for mobile, `md:` for tablet, `lg:` for desktop
- **Inter font** — use `next/font/google` in layout.tsx
- **TypeScript strict** — all props typed, no `any`
- **Barrel exports** — `src/components/index.ts` exports all components

---

## Important Notes

- **Never skip quality checks** without user permission
- **Always ask** before skipping failed tasks
- **Commit after each category** to create checkpoints
- **Push only at the end** to keep remote history clean
- **Use Tailwind classes** — never raw hex in JSX
- **Mobile-first responsive** — always
- **Server Components by default** — only `'use client'` when needed
