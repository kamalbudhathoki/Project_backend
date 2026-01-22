import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  content: 
  { 
    type: String,    
    required: true
   },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  image:{
    type:String,
    
  },
 
  likes: [
    { 
      type: mongoose.Schema.Types.ObjectId,
       ref: "User"
     }
  ],
  comments: [
    {
      text: String,
      author: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User"
         },
      createdAt: { type: Date, default: Date.now }
    }
  ]
  
}, {timestamps:true});

export default mongoose.model("Post", postSchema);
