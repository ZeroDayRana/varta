const { io } = require("socket.io-client");

const SERVER_PORT = process.env.SERVER_PORT || 4000;
const SERVER_URL = `http://localhost:${SERVER_PORT}`;
// socket object connect to the server
export const socket = io(SERVER_URL);