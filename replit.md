# Offline Budget Tracker - PWA

## Project Overview
A Progressive Web App (PWA) for tracking daily expenses with automatic budget reallocation. Built with React, TypeScript, and Tailwind CSS. Works fully offline once loaded and can be installed on iPhone home screens.

## Key Features
- **Budget Setup**: Weekly or monthly budget configuration
- **Expense Tracking**: Log daily expenses with categories (Food, Transport, Shopping, Other)
- **Smart Reallocation**: Automatic budget adjustment based on spending patterns
  - Underspending: Extra money redistributed to future days
  - Overspending: Future daily budgets reduced proportionally
- **Real-time Status**: Green/red indicators showing budget health
- **Offline First**: Full functionality without internet connection
- **PWA Capabilities**: Installable on mobile devices with native app experience

## Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Wouter** for routing
- **React Hook Form + Zod** for form validation
- **date-fns** for date calculations
- **Lucide React** for icons

### Data Persistence
- **LocalStorage** for all budget and expense data
- No backend server required
- All data stored client-side for complete offline functionality

### PWA Implementation
- **Service Worker**: Caches app shell and assets for offline use
- **Web App Manifest**: Enables installation on mobile home screens
- **Offline Indicator**: Visual feedback when working without internet

## Budget Reallocation Algorithm

The app implements a sophisticated budget reallocation algorithm:

1. **Base Calculation**: Daily budget = Total budget / Total days in period
2. **Historical Tracking**: Monitors cumulative spending vs. should-have-spent
3. **Redistribution**: Adjusts today's budget based on past performance
   - Formula: `Adjusted Daily = Base Daily + (Cumulative Difference / Days Remaining)`
4. **Visual Feedback**: Real-time status updates with color-coded indicators

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── BudgetSetup.tsx        # Initial budget configuration
│   │   ├── BudgetDashboard.tsx    # Main status display
│   │   ├── ExpenseInput.tsx       # Add new expenses
│   │   ├── ExpenseList.tsx        # View all expenses
│   │   └── OfflineIndicator.tsx   # Network status banner
│   ├── lib/
│   │   ├── budgetCalculations.ts  # Core algorithm logic
│   │   └── registerServiceWorker.ts
│   └── pages/
│       └── home.tsx                # Main app page
├── index.html                      # PWA meta tags
public/
├── manifest.json                   # PWA configuration
├── service-worker.js              # Offline caching
└── icons/                         # App icons (192x192, 512x512)
shared/
└── schema.ts                      # TypeScript types & Zod schemas
```

## Design System

### Colors
- **Success**: Green (#22c55e) - Under budget
- **Danger**: Red (#ef4444) - Over budget
- **Primary**: Blue (#3b82f6) - Actions and accents

### Typography
- System font stack for native feel
- Hero numbers (5xl) for budget amounts
- Clear hierarchy with size and weight

### Layout
- Mobile-first responsive design
- Sticky header with budget status
- Full-width cards with rounded corners
- Consistent 16px horizontal padding
- 24px vertical spacing between sections

## Development

### Running the App
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### PWA Installation
1. Open app in mobile browser
2. Tap "Add to Home Screen" (iOS Safari) or "Install" (Chrome)
3. App icon appears on home screen
4. Opens in standalone mode (no browser chrome)

## Deployment
Ready for deployment to Netlify or any static hosting service. No server-side code required.

## User Guide

### First Time Setup
1. Select budget period (Weekly or Monthly)
2. Enter total budget amount
3. Click "Start Tracking"

### Adding Expenses
1. Enter amount
2. Select category
3. Add optional description
4. Click "Add Expense"

### Understanding Budget Status
- **Green + "Under Budget"**: Spending less than daily allowance
- **Red + "Over Budget"**: Exceeded daily allowance
- **Adjusted Budget Notice**: Shows when reallocation occurs

### Resetting Budget
- Tap Settings icon (top right)
- Confirm reset
- All data will be cleared

## Browser Support
- Modern browsers with Service Worker support
- iOS Safari 11.1+
- Chrome 40+
- Firefox 44+
- Edge 17+

## Offline Capabilities
- Full app functionality without internet
- Data persists across sessions
- Service Worker caches all assets
- Visual indicator when offline
