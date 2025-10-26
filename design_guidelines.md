# Offline Budget Tracker - Design Guidelines

## Design Approach

**Selected Approach**: Design System - Apple Human Interface Guidelines with Material Design influences

**Justification**: This is a utility-focused productivity app where clarity, efficiency, and mobile optimization are paramount. Users need to quickly log expenses and understand their budget status at a glance. The combination of Apple HIG's clean minimalism and Material Design's data visualization principles provides the ideal foundation.

**Key Design Principles**:
- Clarity over decoration: Every element serves a functional purpose
- Mobile-first hierarchy: Optimize for one-handed iPhone usage
- Instant feedback: Budget status must be immediately visible
- Frictionless data entry: Minimize steps to log expenses
- Trustworthy persistence: Visual confirmation of offline storage

---

## Core Design Elements

### A. Typography

**Font Family**: System font stack (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- Ensures native feel on iPhone
- Zero load time, optimal performance

**Type Scale**:
- **Hero Numbers** (budget amounts): text-5xl, font-bold - Primary budget display
- **Section Headers**: text-2xl, font-semibold - "Daily Budget", "Expenses"
- **Body Text**: text-base, font-normal - Expense descriptions, labels
- **Meta Info**: text-sm, font-medium - Dates, categories, helper text
- **Micro Copy**: text-xs, font-normal - Timestamps, status messages

**Hierarchy Strategy**: Use size and weight contrast to establish clear information hierarchy. Large bold numbers draw immediate attention to budget status, while supporting text remains readable but secondary.

---

### B. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, m-8, gap-6)

**Mobile Layout Structure**:
- **Safe Areas**: pt-safe pb-safe for iPhone notch compatibility
- **Screen Padding**: px-4 (16px) for all content containers
- **Vertical Rhythm**: space-y-6 between major sections, space-y-4 for related items
- **Component Spacing**: Individual cards/sections use p-6 internal padding

**Grid System**:
- Single column layout for mobile (no multi-column grids)
- Stack all elements vertically with consistent gaps
- Full-width components with rounded corners (rounded-2xl)

**Screen Layout**:
```
[Status Bar Safe Area]
[Budget Status Dashboard] - Sticky/fixed at top, always visible
  - Current daily budget
  - Remaining balance (large, prominent)
  - Status indicator
[Main Content Area] - Scrollable
  - Quick expense input (always accessible)
  - Today's expenses list
  - Weekly/Monthly overview
  - Settings/Budget configuration
[Bottom Safe Area]
```

---

### C. Component Library

**1. Budget Status Card** (Primary Dashboard Component)
- Full-width rounded card with elevated appearance
- Large number display (text-5xl) for remaining daily budget
- Status indicator integrated into card (visual weight, not just color)
- Breakdown: Daily allowance vs. spent today
- Progress visualization: Simple horizontal bar or percentage

**2. Quick Expense Input**
- Sticky input area below budget status
- Amount input: Large touch target (min-h-12), numeric keyboard trigger
- Description: Optional text field with placeholder
- Category: Quick selection chips/buttons (Food, Transport, Shopping, Other)
- Submit: Primary action button, full-width or prominent
- All inputs use rounded-lg borders, adequate padding for touch

**3. Expense List Items**
- Card-based design (bg elevated, rounded-lg, p-4)
- Left side: Amount (text-xl, font-bold) + Status contribution
- Right side: Category icon + description
- Bottom: Timestamp (text-sm, reduced emphasis)
- Swipe action: Delete expense (mobile gesture support)
- Empty state: Encouraging message with illustration placeholder

**4. Budget Configuration Screen**
- Toggle switch: Weekly vs. Monthly (large, thumb-friendly)
- Number input: Total budget amount (prominent, center-aligned)
- Start date selector: Calendar interface or date picker
- Submit button: Full-width, primary action style
- Current period summary: Days remaining, daily allocation preview

**5. Navigation**
- Bottom tab bar (iOS pattern): Dashboard, Expenses, Settings
- Icons from Heroicons (outline style for inactive, solid for active)
- Fixed position, elevated appearance
- 3-4 primary destinations maximum

**6. Status Indicators** (Budget Health)
- Visual weight approach: Not just color
- **Under Budget**: Check icon, upward trend indicator, "On Track" label
- **Over Budget**: Alert icon, downward indicator, "Over Budget" label
- **Neutral**: Equal icon, "Exactly on budget" label
- Use icon size and composition weight (not just color) for accessibility

**7. Period Overview Component**
- Calendar-style grid showing daily budget status
- Each day: Small card with date + status indicator
- Current day highlighted
- Tap to see daily breakdown
- Week/Month navigation arrows

**8. Offline Indicator**
- Persistent subtle banner when offline
- Cloud-off icon from Heroicons
- "Working Offline" text
- Auto-sync indicator when back online

---

### D. Interactions & Micro-animations

**Minimal Animation Strategy**: Use sparingly for feedback only

**Essential Animations**:
- **Budget Update**: Number counter animation (0.5s duration) when expense logged
- **Expense Added**: Slide-in animation for new expense card
- **Status Change**: Subtle pulse when crossing over/under budget threshold
- **Input Focus**: Smooth border highlight transition (0.2s)
- **Swipe to Delete**: Transform and fade-out (0.3s)

**Touch Feedback**:
- Active state: Scale down slightly (scale-95) on button press
- Ripple effect on tap (Material Design pattern) for confirmation
- Haptic feedback triggers (via Web API) on important actions

**No animations for**:
- Page transitions (instant for utility feel)
- Status indicator changes (immediate visual clarity)
- Scrolling effects (native browser behavior)

---

## Images

**No images required for this application**. This is a data-focused utility app where:
- Icons serve all visual decoration needs (Heroicons library via CDN)
- Charts/graphs are SVG-based data visualizations
- Illustrations only in empty states (can use placeholder SVG from libraries like unDraw)

**Icon Usage**:
- Heroicons (outline and solid variants)
- Categories: food (shopping-bag), transport (truck), shopping (shopping-cart), other (dots-horizontal)
- Status: check-circle (good), exclamation-circle (alert), minus-circle (neutral)
- Actions: plus-circle, trash, cog, calendar
- Navigation: home, list-bullet, adjustments-horizontal

---

## Mobile-First Specifics

**iPhone Optimization**:
- Minimum touch target: 44x44px (h-11 or larger)
- Thumb zone prioritization: Primary actions in bottom 1/3 of screen
- Keyboard handling: Input fields scroll into view when focused
- One-handed operation: Most frequent actions reachable with thumb

**PWA Enhancements**:
- Splash screen: Simple app name + icon (minimal loading screen)
- App icon: 512x512px, simple budget/money symbol
- Theme color: Matches app's primary surface color
- Display mode: Standalone (no browser chrome)

**Performance Considerations**:
- Lazy load expense history beyond current period
- Virtual scrolling for long expense lists
- Optimistic UI updates (instant feedback before storage)

---

## Accessibility

- Semantic HTML: Use proper heading hierarchy (h1, h2, h3)
- ARIA labels: All icon-only buttons have descriptive labels
- Focus management: Logical tab order, visible focus rings
- Screen reader: Announce budget changes and expense additions
- Contrast: Status indicators use icon + text, not color alone
- Touch targets: Minimum 44px per Apple guidelines