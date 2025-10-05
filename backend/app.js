import express from 'express';
import mongoose from 'mongoose';
import {createServer} from "node:http";
import { connectToSocket } from './controllers/socketManger.js';
import cors from "cors";
import userRouter from "./routes/user.routes.js";


let port = process.env.PORT || 8000;
let app = express();
let server = createServer(app);
let io = connectToSocket(server);
app.set("port", (process.env.PORT || 8000));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use("/", userRouter);

io.on('connection', (socket) => {
  console.log('a user connected');
});

app.get("/", (req, res) => {
    res.send("working");
});


let start = () => {
    server.listen(port, () => {
        console.log(`server is listing on port ${port}`);
    });

    mongoose.connect('mongodb://127.0.0.1:27017/webRTC')
        .then(() => {
            console.log("connected to DB");
        })
        .catch((err) => {
            console.log(err);
        })
}

start();