# FitTrack

## Run the project

Open two terminals in VS Code.

### Terminal 1 - JSON Server (database)
```bash
cd server
npm install
npm start
```
JSON Server runs at `http://localhost:3000`.
The user registration data is saved in `server/db.json` under `users`.

### Terminal 2 - React frontend
From the project root (`my-app`):
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## Registration and login
1. Start JSON Server before registering or logging in.
2. Open the app and choose Create Account.
3. Register with your name, email and password.
4. Check `server/db.json`; the new user will appear in the `users` array.
5. Go to Login and use the same email and password.
6. Successful login stores the basic user details in browser `localStorage` as `currentUser` and opens `/home`.

## Important
This is a frontend learning project using JSON Server. Passwords are stored as plain text in `db.json`; do not use real or reused passwords. A production app must store password hashes on a secure backend.
