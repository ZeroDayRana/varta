# API Routes Overview

## Auth Routes
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

## User Routes
GET    /api/users
GET    /api/users/:id
PUT    /api/users/update

## Chat Routes
POST   /api/chats
GET    /api/chats
GET    /api/chats/:id

## Message Routes                           
POST   /api/messages
GET    /api/messages/:chatId
DELETE /api/messages/:id
