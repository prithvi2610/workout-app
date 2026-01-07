# Decisions Log

## 2026-01-07
Decision: Local first storage
Reason: Fast logging and offline support

Decision: Exercise defaults plus per template overrides
Reason: Avoid repeated data entry, still allow customization

Decision: Store YouTube url and extracted video id
Reason: Reliable embed and external open

Decision: Web app with Next.js 15 + TypeScript + Tailwind + Prisma + SQLite
Reason: Faster initial development, works on all devices, local-first architecture with SQLite

Decision: Modern glass-morphism UI with gradients
Reason: Create an engaging, premium feel for the workout tracking experience

Decision: Session-based workout logging with real-time rest timer
Reason: Minimize friction during workouts, keep users focused on training

Decision: Calendar view for workout history
Reason: Visual consistency tracking, easy access to past performance data

## Implementation Complete

### Milestone 1: Exercise Library ✅
- Full CRUD for exercises
- YouTube video embedding with validation
- Default workout settings (sets, reps, rest)
- Searchable, filterable library

### Milestone 2: Workout Templates ✅
- Template creation with multiple workout days
- Exercise selection from library with default overrides
- Interactive template builder
- Reorderable exercises within days

### Milestone 3: Workout Execution ✅
- Session-based workout logging
- Set-by-set tracking (weight, reps, RPE)
- Countdown rest timer with adjustable intervals
- Exercise progression within session
- Automatic session creation and completion

### Milestone 4: Calendar & History ✅
- Monthly calendar view with workout indicators
- Session detail pages with full workout breakdown
- Volume and performance statistics
- Recent workouts list

### Features Implemented
- Glass-morphism UI design
- Responsive layout for all screen sizes
- Real-time data updates
- Local SQLite database
- YouTube video embed support
- REST API with full CRUD operations
- Client-side state management
- Form validation and error handling
