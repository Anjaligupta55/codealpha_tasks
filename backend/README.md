# ConnectHub Backend API Server

ConnectHub's backend handles account authentication, database records persistence, Cloudinary file uploads, collaborative whiteboard data storage, and WebSocket peer routing relays for real-time video signaling.

---

## 🛠️ Folder Structure Overview

```bash
server/
├── src/
│   ├── config/        # Database connector and cloud configs
│   ├── controllers/   # Route handlers implementing MVC
│   ├── middlewares/   # JWT checks, limits filters, upload handlers
│   ├── models/        # Mongoose database schemas
│   ├── routes/        # Route endpoints maps
│   ├── socket/        # WebSocket room management and WebRTC signaling
│   ├── utils/         # Exception classes and async wraps
│   ├── app.js         # Express app initialization
│   └── server.js      # Boot server, HTTP, and WebSockets instantiation
├── uploads/           # Folder holding local uploads fallback
├── .env               # Local configuration environment keys
└── package.json       # Backend package manifest
```

---

## 🔒 Environment Setup Configurations

Copy the `.env.example` contents to a local `.env` file:
```bash
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/connecthub
JWT_SECRET=super_secret_session_jwt_key_signature_128_bit
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
```

---

## 🔑 REST API Endpoint Routes Reference

### Authentication `/api/auth`
- `POST /register`: Registers new user credentials.
- `POST /login`: Validates user and responds with JWT token payload.
- `POST /logout`: Clears browser secure HttpOnly refresh cookie tokens.
- `POST /refresh`: Toggles JWT token renewals.
- `POST /forgot-password`: Generates reset token.
- `POST /reset-password`: Submits new password values matching active token key.

### Meetings `/api/meetings`
- `POST /`: Initializes a huddle room session.
- `GET /history`: Retrieves list of concluded/active huddles for user.
- `GET /:meetingId`: Inspects specific huddle session details.
- `POST /:meetingId/join`: Registers guest user in participant list.
- `POST /:meetingId/invite`: Sends email invitations via database notifications.
- `DELETE /:meetingId`: Deletes huddle room records (requires Host owner permission).

### Workspace Files `/api/files`
- `POST /upload`: Expects form-data field `'file'` to stream layouts and mock code specs to Cloudinary or local drives.
- `GET /`: Lists drive files matching meeting roomId criteria query details.
- `DELETE /:id`: Deletes files from directory logs.

### Team Chats `/api/messages`
- `GET /:meetingId`: Retrieves messages history log inside a room.
- `POST /:meetingId`: Sends new messages to chat logs.

### Whiteboard Canvas `/api/whiteboard`
- `GET /:meetingId`: Inspects canvas state array records.
- `POST /:meetingId`: Commits current canvas modifications.

---

## 🌐 WebSockets & WebRTC Signaling Events

Handshakes expect the JWT session key inside connection parameters:
```javascript
const socket = io("http://localhost:5000", {
  auth: { token: "YOUR_JWT_ACCESS_TOKEN" }
});
```

### Action Event Triggers
- `join-room`: `{ roomId }` &rarr; Subscribes client socket to roomId huddle.
- `chat-message`: `{ roomId, message, replyTo, replyText }` &rarr; Stores chat log and broadcasts to room.
- `typing`: `{ roomId, isTyping }` &rarr; Relays speaker typing status dots.
- `whiteboard-update`: `{ roomId, canvasData }` &rarr; Syncs drawing lines.
- `webrtc-offer` / `webrtc-answer` / `ice-candidate` &rarr; Relays coordinates between socket peer connections.
