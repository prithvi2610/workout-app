# Architecture

## Suggested v1 stack
Option A: Web app
- Next.js
- SQLite
- Prisma
- Local first using browser storage for drafts, DB for source of truth

Option B: Mobile app
- React Native
- SQLite
- Local first

## Data storage
- Local SQLite
- Optional sync later

## Video embed
- Store YouTube URL and extracted video id
- Embed using YouTube iframe or platform player component
- Always show a clickable link to open externally

## Modules
- Exercise library
- Program and template builder
- Workout session logger
- Calendar
- Analytics
