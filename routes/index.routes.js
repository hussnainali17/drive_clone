// const express=require('express');
// const authMiddleware=require('../middleware/auth')
// const router=express.Router();
// const upload=require('../config/multer.config')
// const fileModel=require('../models/files.model')
// import { getObjectUrl, putObject } from '../services/aws.services';
// router.get('/home',authMiddleware,async function(req,res){
//     const userfiles=await fileModel.find({user:req.user.userId});
//      console.log(userfiles);

//     res.render("home",{files:userfiles})
// })


// router.post('/upload-file',authMiddleware,upload.single('file'),async function(req,res){
//     const file=await fileModel.create({
//         path:req.file.path,
//         originalname:req.file.originalname,
//         user:req.user.userId,
        

//     })
//     // res.send("checck karo");

//     res.json(file)

//     // console.log(req.file);
//     // console.log(req.user);
//     // res.send("file uploaded")
// })

// router.get("/download/:path", authMiddleware, async (req, res) => {
//     try {
//         const loggedInUser = req.user.userId;
//         const filePath = req.params.path;

//         // Find the file in the database
//         const file = await fileModel.findOne({
//             user: loggedInUser,
//             path: filePath
//         });

//         if (!file) {
//             return res.status(401).json({ message: "Unauthorized or file not found" });
//         }

//         // Absolute path to the file
//         const fullPath = path.join(__dirname, "../public/images/uploads", filePath);

//         // Send the file as a download
//         res.download(fullPath, file.filename, (err) => {
//             if (err) {
//                 console.error("Error downloading file:", err);
//                 res.status(500).json({ message: "Error downloading file" });
//             }
//         });

//     } catch (error) {
//         console.error("Server error:", error);
//         res.status(500).json({ message: "Server error" });
//     }
// });

// module.exports = router;

// // router.get('/download/:path',authMiddleware,async(req,res)=>{
// // const loggedInuser=req.user.userId;
// // const path=req.params.path;
// // const file=await fileModel.findOne({
// //     user:loggedInuser,
// //     path:path
// // })
// // if(!file){
// //     return res.status(401).json({
// //         message:"unauthorized"
// //     })
// // }

// // res.download()

// // })

// // module.exports=router;












const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const fileModel = require("../models/files.model");
const { getObjectUrl, putObject } = require("../services/aws.services");

// 🧱 Step 1: Get presigned upload URL (called before uploading to S3)
router.post("/upload-url", authMiddleware, async (req, res) => {
  try {
    const { filename, contentType } = req.body;
    const userId = req.user.userId;
    const fileKey = `uploads2/${userId}/${Date.now()}-${filename}`;

    // Generate upload URL for S3
    const uploadUrl = await putObject(fileKey, contentType);

    // Save metadata in MongoDB
    const file = await fileModel.create({
      key: fileKey,
      originalname: filename,
      user: userId,
      status: "uploading",
      contentType,
    });
    res.json({ uploadUrl, fileKey });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create upload URL" });
  }
});

// 🧱 Step 2: Mark upload as complete (after successful upload)
router.post("/mark-uploaded", authMiddleware, async (req, res) => {
  try {
    const { fileKey } = req.body;
    await fileModel.updateOne({ key: fileKey }, { status: "uploaded" });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update file status" });
  }
});

// 🧱 Step 3: Get all user files
router.get("/home", authMiddleware, async (req, res) => {
  const userFiles = await fileModel.find({ user: req.user.userId });
  res.render("home", { files: userFiles });
});

// 🧱 Step 4: Download file (generate presigned GET URL)
router.get("/download/:key(*)", authMiddleware, async (req, res) => {
  try {
    const fileKey = req.params.key;
    const userId = req.user.userId;
    
    
    // Find the file in MongoDB
    const file = await fileModel.findOne({ key: fileKey, user: userId });
   
    
    if (!file) {
      
      return res.status(404).json({ message: "File not found" });
    }
    
    
    const downloadUrl = await getObjectUrl(`uploads/${fileKey}`);
    
    
    res.json({ downloadUrl });
    
  } catch (err) {
    console.error("Error in download route:", err);
    res.status(500).json({ 
      message: "Error generating download URL",
      error: err.message 
    });
  }
});

module.exports = router;
