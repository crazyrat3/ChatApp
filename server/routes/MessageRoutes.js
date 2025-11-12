import express from 'express'
import { protectedRoute } from '../middleware/auth.js'
import { getmessages, getUsersForSidebar, MarkMessageAsSeen, sendMessage } from '../controllers/messageController.js'


const MessageRouter = express.Router()


MessageRouter.get('/users',protectedRoute,getUsersForSidebar)

MessageRouter.get('/:id',protectedRoute,getmessages)


MessageRouter.get('/mark/:id',protectedRoute,MarkMessageAsSeen)

MessageRouter.post("/send/:id",protectedRoute,sendMessage)
    export default MessageRouter