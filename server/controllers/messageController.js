import cloudinary from "../lib/cloudinary.js";
import Message from "../models/Message.js";
import User from "../models/user.js";
import {io,userSocketmap} from "../server.js"

//Get all user expect logged in user
export const getUsersForSidebar = async (req,res)=>{
    try {
        const userId = req.user._id;
        const filteredUsers = await User.find({_id:{$ne :userId}})
        .select("-password")

        //count the number of messages not seen 
        const unseenMessages = {}
        const promises = filteredUsers.map(async(user)=>{
            const messages = await Message.find({senderId:user._id,receiverId:userId,seen:false})
            if(messages.length > 0){
                unseenMessages[user._id] = messages.length
            }
        })
        await Promise.all(promises)
        res.json({success:true,users:filteredUsers,unseenMessages})
    } catch (error) {
          res.json({success:false,message:error.message})
        console.log(error.message);
        
    }
}


//get all messages for selected user

export const getmessages = async (req,res) =>{
    try {
        const {id:selectedUserId} = req.params;
        const myId = req.user._id;
        const messages =await Message.find({
            $or :[
                {senderId:selectedUserId,receiverId:myId},
                {senderId:myId,receiverId:selectedUserId},
                
            ]
        })

        await Message.updateMany({senderId:selectedUserId,receiverId:myId},{seen:true})
        res.json({success:true,messages})
    } catch (error) {
             res.json({success:false,message:error.message})
        console.log(error.message);
    }
}


// api to mark message as seen  using message id for indvidual message

export const MarkMessageAsSeen = async (req,res) =>{
try {
    const {id} = req.params
    await Message.findByIdAndUpdate(id,{seen:true})
    res.json({success:true})
} catch (error) {
    res.json({success:false,message:error.message})
    console.log(error.message);
}
}


//send message to selected user
export const sendMessage = async(req,res) =>{
    try {
     const {text,image} = req.body;
     const receiverId =req.params.id;
     const senderId = req.user._id

     let imageUrl;
     if(image){
        const uploadResponse = await cloudinary.uploader.upload(image)
        imageUrl = uploadResponse.secure_url;
     }
     const newMessage = await Message.create({
        senderId,
        receiverId,
        text,
        image:imageUrl
     })
     //Emit the new message to receivers socket
     const receiverSocketid = userSocketmap[receiverId]
     if(receiverSocketid){
        io.to(receiverSocketid).emit("newMessage",newMessage)
     }
     res.json({success:true,newMessage})
    } catch (error) {
         res.json({success:false,message:error.message})
    console.log(error.message);
    }
}