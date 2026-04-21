# Study Room

Archived React/Firebase study workspace prototype.

This is an older project I built around 2 years ago to explore a collaborative study-room concept. It is mostly archived now, so I would treat it as a legacy portfolio piece rather than an actively maintained product.

## What it contains

- Email/password and Google authentication
- Protected routes for authenticated users
- A profile/sidebar dashboard layout
- A shared chat room UI with Firestore-backed messages
- A schedule/calendar module
- A quiz module with question storage and timed play
- Firebase Storage support for profile avatars
- Local Firebase Emulator support for Auth, Firestore, and Storage

## Current status

This project is not being actively developed.

It is best described as:

- an archived experimental project
- a frontend-heavy prototype
- a useful portfolio sample for showing React, Firebase, routing, and state management experience

If you show it in a portfolio, be clear that it is a legacy project and not a production app.

## Tech Stack

- React 18
- React Router 6
- Firebase Auth, Firestore, Storage
- Zustand
- Schedule-X
- React Toastify
- Testing Library + Jest

## Running locally

### Prerequisites

- Node.js 18+
- npm 9+
- A Firebase project if you want to use real cloud services

### Standard local run

```bash
npm install
npm start
```

### Local Firebase emulator run

This repo can also run against local Firebase emulators.
Do take care to take care of the bugs that appears when testing locally, this was only meant to be ran and deployed on Firebase completely years back.

```bash
npm install
npm run local
```

That starts:

- React app at `http://localhost:3000`
- Firebase Auth emulator on `9099`
- Firestore emulator on `8080`
- Storage emulator on `9199`
- Emulator UI on `http://localhost:4000`

When running on `localhost`, the app automatically connects to the emulators.
Google sign-in is disabled in emulator mode, so use email/password locally.

## Build and tests

```bash
npm run build
npm test -- --watchAll=false
```

## Deployment note

The repository includes GitHub Pages deployment scripts, but because this is an archived project, treat deployment as optional.
If you do deploy it, update the `homepage` field in [package.json](package.json) to match the new repo.

## Firebase notes

- Update Firebase config in `src/components/dblibs/firebase-config.js` for your own project.
- Auth, Firestore, and Storage rules are included for local/demo use.
- For a real public deployment, tighten rules before exposing it.