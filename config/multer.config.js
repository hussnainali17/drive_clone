// // const multer=require('multer');

// // const storage=multer.memoryStorage();
// // const upload=multer({storage:storage});


// // // upload.single('image');

// // module.export= upload;

// const multer=require('multer');
// const {v4:uuidv4}=require('uuid');
// const path=require('path');
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//       cb(null, './public/images/uploads')
//     },
//     filename: function (req, file, cb) {
//       const uniquename = uuidv4();
//       cb(null, uniquename+path.extname(file.originalname));
//     }
//     ,uniquename:true
//   })
  
//   const upload = multer({ storage: storage })
//   module.exports=upload;