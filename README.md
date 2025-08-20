## Chat App (React Native + Node.js)

This repo contains:
- `server/`: Express + Socket.IO + MongoDB backend
- `mobile/`: React Native (Expo) mobile app

### Prereqs
- Node.js 18+
- MongoDB 6+ (local or Atlas)
- Android Studio (emulator) or a device with Expo Go

### Setup
1) Backend

```
cd server
copy env.example .env  # on Windows; or create .env manually
npm install
npm run dev
```

2) Mobile

```
cd mobile
npm install
# Optionally set env:
# setx EXPO_PUBLIC_API_URL http://10.0.2.2:4000
# setx EXPO_PUBLIC_SOCKET_URL http://10.0.2.2:4000
npm start
```

On Android emulator, the backend URL `http://10.0.2.2:4000` maps to host `localhost:4000`.

### Features (MVP)
- JWT auth: Register, Login
- User list with online presence
- 1:1 chat: real-time messaging, message history, typing indicators
- Delivery and read receipts

### API Summary
- REST: `POST /auth/register`, `POST /auth/login`, `GET /users`, `GET /conversations/:id/messages`
- Sockets: `message:send`, `message:new`, `typing:start|stop`, `message:delivered`, `message:read`

### Demo
Record a short screen capture (≤5 min) showing: register/login, open a chat, send/receive, typing indicator, read receipts.


