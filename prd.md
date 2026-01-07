Product Requirements Document

Workout Tracking and Progressive Overload App

1. Product Overview
1.1 Problem Statement

Most workout tracking apps either feel too manual or too rigid. Users want to track workouts quickly, follow a structured plan, and clearly see progressive overload over time without constantly rebuilding routines or spreadsheets.

1.2 Goal

Build a simple but powerful workout app that:
• Encourages consistent training
• Makes progressive overload obvious and intentional
• Reduces logging friction
• Provides clarity on what to do each workout day
• Tracks progress across time visually and numerically

1.3 Target User

Primary user is you.
Secondary users are serious gym goers who train 3 to 6 days per week and care about strength and hypertrophy.

2. Core User Goals

• Know exactly what workout to do today
• Log sets, reps, and weight quickly
• Progress weights or reps intelligently
• Review past performance for any exercise
• Maintain long term consistency using a calendar view

3. Key Features
3.1 Workout Program Management

• Create predefined workout programs
• Programs consist of workout days
• Each workout day has ordered exercises
• Each exercise has target sets, reps, and optional tempo or notes

Example
Push Day
Bench Press
4 sets x 6 to 8 reps
Target load auto suggested based on last session

3.2 Exercise Library

• Pre populated exercise list
• Exercises have name, muscle group, equipment type
• Ability to add custom exercises
• Each exercise stores historical performance

3.3 Workout Logging

• One tap start workout
• Log per set
• Weight
• Reps
• RPE optional
• Ability to edit past workouts

3.4 Progressive Overload Engine

• Automatically suggest next session weights
• Rules configurable per exercise or globally
• Examples
If all sets hit top rep range, increase weight next time
If reps missed, keep weight constant
If multiple failures, suggest deload

• Show clear indicators
Up arrow for progression
Flat indicator for maintenance
Down arrow for regression

3.5 Calendar and History

• Calendar view showing completed workouts
• Tap any date to view workout details
• Streak tracking optional
• Missed workout visibility

3.6 Analytics and Insights

• Exercise level progress charts
• Volume per muscle group per week
• Estimated 1RM trend
• Personal records tracking

4. User Flows
4.1 First Time Setup

User opens app

Chooses create program or use template

Selects training days per week

Program auto generated or manually edited

Ready to train

4.2 Daily Workout Flow

Open app

Today workout highlighted

Start workout

Log sets as completed

End workout

Progression suggestions saved automatically

4.3 Reviewing Progress

Open calendar or analytics tab

Select exercise or date

View performance history and trends

5. Functional Requirements

• Offline first support
• Fast logging with minimal taps
• Data persistence locally with optional cloud sync
• Editable past workouts
• Versioned workout programs

6. Non Functional Requirements

• Simple clean UI
• Mobile first design
• Fast load time
• Reliable data storage
• Export data as CSV or JSON

7. Success Metrics

• Consistent weekly usage
• Reduced skipped workouts
• Visible strength progression over time
• Low friction logging time per workout

8. Out of Scope for V1

• Social features
• Coaching marketplace
• Nutrition tracking
• Wearable integrations

9. Open Questions

• Web only or mobile app first
• iOS Android or both
• Local only or account based from day one
• Simple rule based progression or adaptive later

1. Add workouts to your repository of workout movements
Feature name

Exercise Library Management

User stories

As a user, I can add a new exercise to my library so I can use it in workouts.

As a user, I can edit an exercise so I can fix names, notes, defaults, or the linked video.

As a user, I can archive an exercise so it no longer shows up in search, but historical logs remain intact.

Functional requirements

Add exercise with required fields: Exercise name.

Optional fields: primary muscle group, secondary muscle groups, equipment, tags, notes.

Search and filter exercises by name, muscle group, equipment, tags.

Prevent duplicate names, or allow duplicates but warn and suggest merge.

2. YouTube link per exercise, clickable plus embedded playback
Feature name

Exercise Video Attachment

User stories

As a user, I can paste a YouTube link for an exercise so I can quickly reference form guidance.

As a user, I can tap the link to open it in YouTube.

As a user, I can play the video inside the app on the exercise detail screen and during a workout.

Functional requirements

Accept YouTube URLs in common formats:

youtu.be video id

youtube.com watch with v parameter

youtube.com shorts

Store both the original URL and the extracted video id.

UI behaviors:

Exercise detail page shows a preview embed with play controls.

Workout logging screen shows a small inline player or a tap to expand player, so it does not clutter logging.

A visible hyperlink is always present, so you can open externally.

Validation:

If the URL is not recognized as YouTube, show an error and do not save.

If the URL is valid but video id cannot be extracted, save URL but flag video as unavailable.

Non functional requirements

Works on mobile and desktop web if you choose a web stack.

Minimal distraction while logging, quick collapse back to sets.

3. Sets, reps, rest time with defaults and per workout overrides
Feature name

Exercise Prescription Defaults and Overrides

There are two layers here, global defaults stored on the exercise, and per program or per workout overrides.

User stories

As a user, I can set default sets, reps, and rest time for an exercise so I do not re enter them every time.

As a user, I can override those defaults for a specific workout day so my plan can differ from the baseline.

As a user, I can override during a live workout if I need to adjust on the fly.

Functional requirements

Defaults on exercise:

default sets: integer

default rep range: min reps and max reps, or a fixed rep count

default rest seconds: integer

When adding an exercise to a workout day:

auto populate sets, reps, rest from exercise defaults

allow overwriting these values for that workout day

During logging:

show prescribed sets and rep target

allow changing rest for that session without changing the template, with an option “save these as new defaults” if you want that behavior

UX details

On workout day builder:

each exercise row shows sets, reps, rest inline

tap opens editor for that row

On workout execution:

timer button for rest, starts counting down using prescribed rest

allow quick adjust rest plus 15, plus 30, minus 15, minus 30 seconds

Data model additions, practical and build ready
Exercise

id

name

primary_muscle_group

secondary_muscle_groups

equipment

notes

youtube_url

youtube_video_id

default_sets

default_reps_min

default_reps_max

default_rest_seconds

is_archived

created_at

updated_at

Workout Template Exercise Entry

This is the per day override layer.

id

workout_template_id

exercise_id

order_index

prescribed_sets

prescribed_reps_min

prescribed_reps_max

prescribed_rest_seconds

notes

Logged Set Entry

This is the actual performance layer.

id

workout_session_id

exercise_id

set_number

weight

reps

rpe optional

completed_at

What this implies for the first build slice

Build in this order so you get value fast:

Exercise library CRUD, with YouTube link validation and storage

Workout day builder that pulls defaults into prescription fields

Workout execution logger with rest timer and quick rest edits

Embedded video view on exercise detail and inside workout