import express from "express";
import dotenv from "dotenv";
import {db} from "@repo/backend-common/dbClient"
import {SigninSchema, SignupSchema, RoomSchema, ChatSchema} from "@repo/zod/zodSchemas"

dotenv.config({
    path :  "../../.env"
})

const app = express();

app.get("/", async(req, res) => {
    res.send('hello from server');
                 
    await db.orm.public.User.create({
        "email" : "test123@gmail.com",
        "username" :"test123",
        "password" : "test123"
    })

    zodSchemas.
    console.log("user created!")
})


db.connect({url : process.env.DATABASE_URL!}).then(() => {
    console.log("db connected successfully!");
    app.listen(8000, () => {
        console.log("http server active on port : 8000");
    });
});  
    