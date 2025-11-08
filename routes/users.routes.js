const express=require('express');

const router=express.Router();
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const {body,validationResult}=require('express-validator')
const userModel=require('../models/user.model')


//  /user/register
router.get('/register',function(req,res){
    res.render('register')
})



router.post('/register',body('email').trim().isEmail().isLength({min:13}),
body('username').trim().isLength({min:3}),
body('password').trim().isLength({min:5})    
    ,async function(req,res){
    const errors=await validationResult(req);

    if(!errors.isEmpty()){
        // res.send("invalid data");
        return res.status(400).json({
            errors:errors.array(),message:"invalid data"
        })
    
    }
    const {username,email,password}=req.body;

    // console.log(errors);
    //  res.send(errors);
    // console.log(req.body);
    // res.send("user registered")
    const hashpassword= await bcrypt.hash(password,10)// 10 times hasing is performed
    const user=await userModel.create({
    email,username,
    password:hashpassword
    // password it is not hashed
    })
    res.json(user);
})
router.get('/login',function(req,res){
    res.render('login')
})

router.post('/login',body('username').trim().isLength({min:3}),body('password').trim().isLength({min:5}), 
async(req,res)=>{
    const errors=await validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors:errors.array(),message:"invalid data"
        })
    
    }
    const {username,password}=req.body;
    const user=await userModel.findOne({username:username});
    if(!user){
        return res.status(400).json({message:"username or password is incorrect"})

    }
   const isMatch=await bcrypt.compare(password,user.password);
   if(!isMatch){
    return res.status(400).json({message:"username or password is incorrect"})

   }

   const token=jwt.sign({
    userId:user._id,
    email:user.email,
    username:user.username
   },process.env.JWT_SECRET);// it is stored in cookie so we have to  install cookie parser

   //res.json({token})

   res.cookie('token',token)
//    res.send('logged in')
res.redirect('/home');


})

module.exports=router;