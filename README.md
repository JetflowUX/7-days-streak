# 7-Day Streak Tracker

A beautiful, interactive React component for tracking daily streaks with ADA rewards. Features smooth animations, glassmorphism design, and confetti celebrations.

## Features

- 🔥 **Visual Streak Counter** - Display current streak with animated progress ring
- 📅 **Daily Calendar Grid** - Track completed, active, and locked days across a 7-day week
- 🎉 **Confetti Celebrations** - Animated confetti effect when claiming daily rewards
- ✨ **Glassmorphism Design** - Modern, frosted glass aesthetic with blur effects
- 🎨 **Tailwind CSS** - Fully responsive design that works on mobile and desktop
- ⚡ **Framer Motion** - Smooth animations and transitions throughout
- 🎭 **Reward Modal** - Beautiful modal that auto-closes after claiming rewards

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Lucide React** - Icon components
- **Canvas Confetti** - Celebration effects
- **Vite** - Build tool and dev server

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/JetflowUX/7-days-streak.git
cd 7-days-streak

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5174/`

## Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm preview

# Run ESLint
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── ClaimButton.tsx      # Daily claim button with confetti
│   ├── ProgressRing.tsx     # Animated progress circle
│   ├── RewardModal.tsx      # Celebration modal
│   ├── StreakDay.tsx        # Individual day component
│   └── StreakTracker.tsx    # Main tracker component
├── hooks/
│   └── useStreakData.ts     # Streak state management
├── App.tsx                  # Root component
├── index.tsx                # React DOM entry point
└── index.css                # Global styles
```

## Component Overview

### StreakTracker
The main component that orchestrates the entire streak tracking interface. Displays the current streak, calendar grid, and claim button.

### StreakDay
Individual day cards that show:
- **Locked** - Days not yet reached
- **Active** - Current day with spinning indicator
- **Completed** - Past days with green checkmark

### ProgressRing
Animated circular progress indicator showing streak progress from 0-7 days.

### ClaimButton
Interactive button that triggers confetti animation and updates the streak when clicked.

### RewardModal
Beautiful auto-closing modal that celebrates successful streak claims.

## Customization

### Colors
Modify the color scheme in component classNames:
- Background: `bg-[#0f111a]` (dark)
- Accent: `bg-blue-500/10` and `border-blue-400`
- Gradient: `from-[#00F2FE] to-[#4FACFE]`

### Streak Duration
Change the week from 7 days by:
1. Updating the `days` array in `StreakTracker.tsx`
2. Adjusting the progress ring calculations in `ProgressRing.tsx`

### Animations
Control animation speeds and effects in:
- `dayVariants` in `StreakDay.tsx`
- `motion` props in `RewardModal.tsx` and `ClaimButton.tsx`

## Future Enhancements

- Backend integration for persistent streak data
- User authentication
- Leaderboards
- Customizable reward amounts
- Push notifications for daily reminders
- Dark/light theme toggle

## License

MIT

## Author

[JetflowUX](https://github.com/JetflowUX)
