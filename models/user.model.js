const mongoose=require('mongoose');


const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        minlength:[3,'username must be at least 3 characters long']
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        minlength:[13,'email must be at least 13 characters long']
    },password:{
        type:String,
        required:true,
        trim:true,
        minlength:[5,'password must be at least 5 characters long']
    }
});


module.exports=mongoose.model('user',userSchema)