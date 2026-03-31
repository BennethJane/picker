const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    Name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phoneNumber:{
       type:String,
       required:true
    },
    password:{
        type:String,
        required:true,
    },
    otp:{
        type:String,
        require:true
    },
    otpExpiresAt:{
        type:Date
    },

    isVerified:{
        type:Boolean,
        default:false
    }
    
},{timestamp:true});

const userModel = mongoose.model('users',userSchema);

module.exports = userModel 
  