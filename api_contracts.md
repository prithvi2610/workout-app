# API Contracts

If building as a web app with a backend.

## Exercises
GET /api/exercises
POST /api/exercises
GET /api/exercises/:id
PUT /api/exercises/:id
POST /api/exercises/:id/archive

## Templates
GET /api/templates
POST /api/templates
GET /api/templates/:id
PUT /api/templates/:id

## Sessions
POST /api/sessions
PUT /api/sessions/:id/end
GET /api/sessions?from=YYYY-MM-DD&to=YYYY-MM-DD
GET /api/sessions/:id
POST /api/sessions/:id/exercises
POST /api/sessions/:id/sets
