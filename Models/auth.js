const mongoose = require("mongoose");
const userschema=new mongoose.Schema({
    Name:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true,
        unique:true
    },
    Password:{
        type:String,
        required:true

    },
    role:{
        type:String,
        required:true,
        default:"Normal"
    
    }
})
const userModel=mongoose.model('userModel',userschema);
module.exports=userModel;


