import mongoose from "mongoose"
import 'dotenv/config'
const dbconnect = async()=> {
    const uri = process.env.MONGO_URI;
    if(!uri){
        console.error("Uri string not found")
        process.exit(1);

    }
    try{
         const conn = ( await mongoose.connect(uri));
    if(conn){
        console.log("database connect successfully");
    }
    } catch (err){
        console.error('ERROR:' +err);
        process.exit(1);
    }
    
}
export default dbconnect;