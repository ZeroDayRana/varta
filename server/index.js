const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const SERVER_PORT = process.env.SERVER_PORT || 4000;

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // join private room
    socket.on("join_room", (roomId) => {
        socket.join(roomId);
        console.log(`${socket.id} joined ${roomId}`);
    });

    // send message
    socket.on("send_message", (data) => {
        io.to(data.roomId).emit("receive_message", data);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

server.listen(SERVER_PORT, () => {
    console.log(`Socket server running on port ${SERVER_PORT}`);
});