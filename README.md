# Build X – Social Media Application

A beginner full-stack project inspired by X (formerly Twitter), developed as part of the Software Development Recruitment Task.

## Features

- User signup and login.
- Basic onboarding screen.
- Home feed displaying posts.
- Create text posts (280-character limit).
- Like and bookmark posts.
- Delete posts.
- Basic profile and navigation interface.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/chethanv2852007-oss/x-clone
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   npm install express cors
   ```

3. Start the backend:
   ```bash
   node server.js
   ```

4. Open `INDEX.html` using VS Code Live Server.

The backend runs at `http://localhost:3000`.

## Test Accounts

| Username | Password |
|---|---|
| admin | admin123 |
| user | user123 |
| test | test123 |

## Current Limitations

- Data is stored in in-memory arrays and resets when the server restarts.
- Some onboarding, profile and follow functionality is frontend-only.
- Several planned backend features are incomplete.
- MongoDB, AI integration and Redis have not been implemented.

## AI Assistance Disclosure

AI assistance was used during development to understand backend concepts, learn Node.js and Express.js, and connect the frontend with backend APIs.

AI assistance was also used for Task B, the separate open-source contribution involving task priority support in the What's Next? project.

I reviewed and worked through the implementation to understand the code.

## Development Note

I was unwell during the task period, which limited the time available to complete the backend and remaining features. This submission represents the work completed so far.
