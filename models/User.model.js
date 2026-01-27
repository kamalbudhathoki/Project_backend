import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username:
  
  { 
    type: String,
     required: true,
      unique: true 

  },
  email:{
    type: String
  },
  password:
   {
     type: String,
      required: true 
    },
  profilePicture: String,
  bio: String
},{timestamps:true});

export default mongoose.model("User", userSchema);
