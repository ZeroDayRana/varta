# MongoDB Collections & Schemas

## users Collection
{
  _id: ObjectId,

  username: String,
  email: String,
  password: String,

  avatar: String,
  bio: String,

  isOnline: Boolean,
  lastSeen: Date,

  createdAt: Date,
  updatedAt: Date
}

## chats Collection
{
  _id: ObjectId,

  participants: [ObjectId],

  latestMessage: ObjectId,

  isGroupChat: Boolean,

  groupName: String,
  groupAvatar: String,

  groupAdmin: ObjectId,

  createdAt: Date,
  updatedAt: Date
}

## messages Collection
{
  _id: ObjectId,

  sender: ObjectId,
  chat: ObjectId,

  content: String,

  image: String,
  file: String,

  seenBy: [ObjectId],

  edited: Boolean,

  deleted: Boolean,

  createdAt: Date,
  updatedAt: Date
}

## notifications Collection
{
  _id: ObjectId,

  user: ObjectId,

  type: String,

  message: ObjectId,

  isRead: Boolean,

  createdAt: Date
}