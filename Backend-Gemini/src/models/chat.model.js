import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },

    userId:{
        type:String,
        required:true
    
    }
},{timestamps:true});
const chat = mongoose.model('chat',chatSchema);
export default chat