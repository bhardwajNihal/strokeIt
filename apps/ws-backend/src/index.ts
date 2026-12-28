import { WebSocketServer } from "ws";
import {db} from "@repo/backend-common/dbClient"
import dotenv from "dotenv";
dotenv.config({
    path :  "../../.env"
})

console.log("secret : ",process.env.JWT_SECRET);


const wss = new WebSocketServer({port : 8001});


wss.on("connection", (socket) => {


    console.log("connection recieved!");

    socket.on("message", (message) => {
      socket.send("hello from the server!");
    })

})