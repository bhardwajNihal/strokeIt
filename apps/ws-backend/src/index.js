import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8001 });
wss.on("connection", (socket) => {
    console.log("connection recieved!");
    socket.send("hello from the server!");
});
