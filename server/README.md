## Chat Server (Node.js + Express + Socket.IO + MongoDB)

### Requirements
- Node.js 18+
- MongoDB 6+ (local or Atlas)

### Environment
Create `.env` with:

```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/chat_app
JWT_SECRET=change_me
MOBILE_APP_ORIGIN=*
```

If dotfiles are blocked, create `env.example`, copy to your own `.env`.

### Install & Run

```
npm install
npm run dev
```

Health: `GET /health` → `{ ok: true }`

### REST API
- POST `/auth/register` { name, email, password }
- POST `/auth/login` { email, password }
- GET `/users` (Bearer token)
- GET `/conversations/:id/messages` (Bearer token, query: limit, before)

### Socket Events
- `message:send` { toUserId, text, conversationId? } → ack: { ok, message }
- `message:new` { message }
- `typing:start` { conversationId, fromUserId }
- `typing:stop` { conversationId, fromUserId }
- `message:delivered` { messageId, conversationId }
- `message:read` { conversationId, readByUserId }

Connect with JWT via `auth.token` or `Authorization: Bearer <token>` header.

### Data Models
- User: name, email, passwordHash, isOnline, lastSeenAt
- Conversation: participants[2], lastMessageText, lastMessageAt
- Message: conversation, sender, recipient, text, status(sent|delivered|read)


