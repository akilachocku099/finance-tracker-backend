# Finance Tracker - Backend

This is the custom Node.js & Express backend API for the Finance Tracker application. It handles user authentication data streams and provides secure REST endpoints to read and write spending records to a localized JSON database structure.

## Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** Local JSON File Storage (`expenses.json`, `users.json`)

## How to Run Locally
1. Clone the repository
2. Run `npm install` to download dependencies
3. Start the server using `npm start` or `node app.js`
4. The API will listen dynamically on `http://localhost:3000`