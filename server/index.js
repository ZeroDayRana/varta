const dotenv = require("dotenv");
dotenv.config();
const fs = require("fs");
if (fs.existsSync(".env.local")) {
    dotenv.config({
        path: ".env.local",
        override: true,
    });
}

const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { createMessage, markMsgAsSeen } = require("../src/lib/messageService");
const { connectDB } = require("../src/lib/db");


const SERVER_PORT = process.env.SERVER_PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error("Missing MONGODB_URI in environment");
    process.exit(1);
}

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

async function startServer() {
    try {
        await connectDB();
        console.log("Connected to MongoDB");

        io.on("connection", (socket) => {
            console.log("User connected:", socket.id);

            socket.on("join_room", (roomId) => {
                socket.join(roomId);
                console.log(`${socket.id} joined ${roomId}`);
            });

            socket.on("send_message", async (data) => {
                const { tempId, ...messageData } = data;
                try {
                    const message = await createMessage(messageData);
                    io.to(data.roomId).emit("receive_message", {
                        ...message.toObject(),
                        tempId
                    });
                } catch (err) {
                    console.error("Error creating message:", err);
                }
            });

            socket.on("mark_messages_seen", async ({ conversationId, userId }) => {
                try {
                    const seenMessages = await markMsgAsSeen({ conversationId, userId });
                    io.to(conversationId).emit("messages_seen", seenMessages);
                } catch (err) {
                    console.error("Error marking messages seen:", err);
                }
            });

            socket.on("disconnect", () => {
                console.log("User disconnected:", socket.id);
            });
        });

        server.listen(SERVER_PORT, () => {
            console.log(`Socket server running on port ${SERVER_PORT}`);
        });
    } catch (err) {
        console.error("Failed to connect to MongoDB", err);
        process.exit(1);
    }
}

startServer();