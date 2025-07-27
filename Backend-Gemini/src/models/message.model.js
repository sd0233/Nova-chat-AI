import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },

    userId:{
        type:String,
        required:true
    
    }
},{timestamps:true});
const Message = mongoose.model('message',messageSchema);
export default Message;