# Workout App

A workout logging app focused on progressive overload, fast logging, an exercise library, and a calendar history.

## 🚀 Quick Start

### Start the App
```bash
cd /Users/prithvi.elangovan/Documents/devwork/workout_app
./start.sh
```

Then open your browser to: **http://localhost:3000**

### Stop the App
Press `Ctrl+C` in the terminal where the app is running

## 💻 Daily Usage

1. **Open Terminal** (or use existing terminal)
2. **Navigate to project**: `cd ~/Documents/devwork/workout_app`
3. **Run**: `./start.sh`
4. **Open browser**: http://localhost:3000
5. **When done**: Press `Ctrl+C`

## 📱 Features

### ✅ Exercise Library
- Add exercises with YouTube form videos
- Set default sets, reps, rest time
- Organize by muscle group and equipment

### ✅ Workout Templates
- Create programs (e.g., Push Pull Legs)
- Build workout days with exercises
- Defaults auto-populate from exercise library

### ✅ Workout Logger
- Log sets in real-time (weight, reps, RPE)
- Countdown rest timer with quick adjustments
- Track your performance live

### ✅ Calendar & History
- View all completed workouts
- Track consistency
- Review past performance and volume

## 🗄️ Database

Your workout data is stored locally in:
```
prisma/dev.db
```

**Backup your data**: Just copy this file to backup your workouts!

## 📚 Documentation
- prd.md - Product requirements
- architecture.md - Technical architecture
- data_model.md - Database schema
- api_contracts.md - API endpoints
- ux_flows.md - User flows
- qa_plan.md - Testing plan
- decisions.md - Implementation decisions
