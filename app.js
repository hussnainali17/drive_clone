const express=require('express');
const app=express();
const router=express.Router();
const cookieParser=require('cookie-parser');
app.set('view engine','ejs');

// const multer=require('multer');
// const storage=multer.memoryStorage();
// const upload=multer({storage:storage});
// upload.single('image');


const dotenv=require('dotenv');
dotenv.config();
const connectDB=require('./config/db');
connectDB();

const userRouter=require('./routes/users.routes')
const indexRouter=require('./routes/index.routes')
// app.get('/',(req,res)=>{
//     res.send('hello world');
// })
// app.get('/',(req,res)=>{
//     res.render('index');
// })

// we can not see the data of post route ,if we want to see the route we have to use these built in middlewares 
// for viewing the data
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

// here we have created separate routes folder ,in folder we have created a separate file users.routes.js
// we have to use /user before every route due to below line it is the indutry standard 
app.use('/',indexRouter)
app.use('/user',userRouter)


app.listen(3000,()=>{
    console.log('server is running on port 3000')
});