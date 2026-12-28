import express from "express";
import dotenv from "dotenv";
import {db} from "@repo/backend-common/dbClient"

dotenv.config({
    path :  "../../.env"
})

console.log("secret : ",process.env.JWT_SECRET);


const app = express();

app.get("/", (req, res) => {
    res.send('hello from server');
})


app.listen(8000);