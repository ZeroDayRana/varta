# Folder Structure

# Root Structure

```txt
varta/
│
├── client/
├── server/
├── README.md
└── INFO.md
```

# Frontend Structure

```txt
client/
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │   ├── axios.ts
│   │   ├── auth.api.ts
│   │   ├── user.api.ts
│   │   └── message.api.ts
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── chat/
│   │   │   ├── ChatBox.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   └── TypingIndicator.tsx
│   │   │
│   │   ├── sidebar/
│   │   │   ├── Sidebar.tsx
│   │   │   └── ChatItem.tsx
│   │   │
│   │   ├── common/
│   │   │   ├── Loader.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Button.tsx
│   │   │
│   │   └── forms/
│   │
│   ├── context/
│   │
│   ├── hooks/
│   │
│   ├── layouts/
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Home.tsx
│   │   ├── Profile.tsx
│   │   └── Chat.tsx
│   │
│   ├── routes/
│   │   └── ProtectedRoute.tsx
│   │
│   ├── services/
│   │   ├── socket.ts
│   │   └── auth.service.ts
│   │
│   ├── store/
│   │
│   ├── styles/
│   │
│   ├── types/
│   │
│   ├── utils/
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

# Backend Structure

```txt
server/
│
├── src/
│   │
│   ├── config/
│   │   ├── db.ts
│   │   └── socket.ts
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── user.controller.ts
│   │   ├── chat.controller.ts
│   │   └── message.controller.ts
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── upload.middleware.ts
│   │
│   ├── models/
│   │   ├── User.ts
│   │   ├── Chat.ts
│   │   ├── Message.ts
│   │   ├── Group.ts
│   │   └── Notification.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── user.routes.ts
│   │   ├── chat.routes.ts
│   │   └── message.routes.ts
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── chat.service.ts
│   │   └── message.service.ts
│   │
│   ├── sockets/
│   │   ├── chat.socket.ts
│   │   ├── typing.socket.ts
│   │   └── presence.socket.ts
│   │
│   ├── types/
│   │
│   ├── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── package.json
├── tsconfig.json
└── .env
```