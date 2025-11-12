import express from 'express'
import 'dotenv/config'
import cors  from 'cors'
import http, { createServer } from 'http'
import { connectDB } from './lib/db.js';
import userRouter from './routes/UserRoutes.js';
import MessageRouter from './routes/MessageRoutes.js';
import { Server } from 'socket.io';


//Create express app and http server

const app = express();
const server = createServer(app)

//initialize socket.io server
export const io = new Server(server,{
    cors:{origin:"*"}
})

//Store online users
export const userSocketmap = {} //{userId:socketId}

//Socket.io connection handler
io.on("connection",(socket)=>{
    const userId = socket.handshake.query.userId;
    console.log("User connected",userId);
    if(userId) userSocketmap[userId] = socket.id

    //emit online users to all connected client
    io.emit("getOnlineUsers",Object.keys(userSocketmap))
    socket.on("disconnect",()=>{
        console.log("User Disconnected",userId)
        delete userSocketmap[userId]
        io.emit("getOnlineUsers",Object.keys(userSocketmap))
    })
})

//Middleware setup
app.use(express.json({limit:"4mb"}))
app.use(cors())

app.use("/api/status",(req,res)=>res.send("Server is live"))
app.use('/api/auth',userRouter)
app.use('/api/messages',MessageRouter)


//Connect to mongoDB

await connectDB()
const PORT = process.env.PORT || 5000;
if(process.env,NODE_ENV !== "production"){
server.listen(PORT,()=>{
    console.log(`Server is running on PORT:` +PORT)
})
}

export default server