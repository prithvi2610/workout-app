# Data Model

## Exercise
- id
- name
- primary_muscle_group
- secondary_muscle_groups
- equipment
- notes
- youtube_url
- youtube_video_id
- default_sets
- default_reps_min
- default_reps_max
- default_rest_seconds
- is_archived
- created_at
- updated_at

## WorkoutTemplate
- id
- name
- days_per_week
- created_at
- updated_at

## WorkoutDayTemplate
- id
- workout_template_id
- name
- order_index

## WorkoutDayExercise
- id
- workout_day_template_id
- exercise_id
- order_index
- prescribed_sets
- prescribed_reps_min
- prescribed_reps_max
- prescribed_rest_seconds
- notes

## WorkoutSession
- id
- workout_day_template_id nullable
- started_at
- ended_at
- notes

## WorkoutSessionExercise
- id
- workout_session_id
- exercise_id
- order_index
- prescribed_sets
- prescribed_reps_min
- prescribed_reps_max
- prescribed_rest_seconds
- notes

## WorkoutSet
- id
- workout_session_exercise_id
- set_number
- weight
- reps
- rpe nullable
- completed_at
