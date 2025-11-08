// const mongoose=require('mongoose');

// const fileSchema=new mongoose.Schema({
//     path:{
//         type:String,
//         required:[true,'path is required']
        
//     },originalname:{
//         type:String,
//         required:[true,'originalname is required']
//     },
//     user:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:'user',
//         required:[true,'id required']
//     }
// })

// module.exports=mongoose.model('file',fileSchema)

const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  key: String,
  originalname: String,
  contentType: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, enum: ["uploading", "uploaded"], default: "uploading" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("File", fileSchema);
