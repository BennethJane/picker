 // impport Model
const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const sendMail =require('../utils/nodemailer');
const otpGenerator = require('otp-generator');
const { signUpTemplate } = require('../utils/emailTemplate')
const jwt = require('jsonwebtoken')


exports.signUp = async(req,res)=>{
    try {

       const {fullName,password,phoneNumber,email} = req.body;

       const emaiLExists = await userModel.findOne({email:email})
        if(emaiLExists){
          return res.status(400).json({
        message:`User with email:${email}already exist`
      })
    }

      const  OTP = otpGenerator.generate
      (4,{upperCaseAlphabets:false,
        lowerCaseAlphabets:false,specialChars:false});

        const expiresAt = new Date(Date.now()+10*60000)

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);
        const user  = await userModel.create({
          fullName,
          email,
          phoneNumber:`+234${phoneNumber}`,
          otp:OTP,
          password:hashedPassword,
           otpExpireAt:expiresAt

        })


    const emailOptions={
    email:user.email,
    subject:'Welcome to picker',
    html:signUpTemplate(user.fullName,OTP)
     
   }
    await sendMail(emailOptions)
    // CREATE THE RESPONSE
    const data = {
      fullName:user.fullName,
      email:user.email,
      phoneNumber:user.phoneNumber
    }
    res.status(201).json({
      message:'User created sucessfully',
      data
    })
    } catch (error) {
      res.status(500) .json({
        message:error.message
      }) 
    }
}

exports.verifyEmail = async(req,res)=>{
  try {
    const {email,otp} = req.body;
    const user = await userModel.findOne({email})
    if(!user){
      return res.status(404).json({
        message:'user not found'
      })
    }
    console.log(new Date() > user.otpExpiresAt);
    console.log(user.otp != otp)
    if(new Date() > user.otpExpiresAt || user.otp != otp){
      return res.status(400).json({
        message:'Invalid OTP'
      })
    }

    
    user.isVerified = true;
    user.otp = null
    user.otpExpiresAt = null

    await user.save()

    res.status(200).json({
      message:'user verified successfully'
    })

  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

exports.resendOTP = async(req,res)=>{
   try {
  const {email} = req.body;

  const user = await userModel.findOne({email})

  if(!user){
    return res.status(404).json({
      message:'user not found'
    })
  }
const OTP = otpGenerator.generate
(4,{upperCaseAlphabets:false,
lowerCaseAlphabets:false,specialChars:false});

const expiresAt = new Date(Date.now() + 10 *60000)

  user.otp = OTP;
  user.otpExpiresAt = expiresAt;

  const emailOptions = {
    email:user.email,
    subject:'New OTP confirmation',
    html:signUpTemplate(user.fullName,OTP)
  }
  await sendMail(emailOptions);


  await user.save()


  res.status(200).json({
    message:'OTP sent successfully'
  })

} catch (error) {
    res.status(500).json({
      message:error.message
    })
   }
}


exports.login = async(req,res) =>{
  try {
    const {email,password}= req.body
    // find the user trying to verify
   const user = await userModel.findOne({email})
   if(!user){
    return res.status(404).json({
      message:'user not found'
    })
   }

  //  check if the user is verified
  if(user.isverified == false){
    return res.status(404).json({
      message:'please verify your email'
    })
  }
  // verify if the password is correct
   const passwordCorrect = await bcrypt.compare(password,user.password);
   if(!passwordCorrect){
    return res.status(400).json({
      message:'Invalid credential' 
    })
   }

  // generate a token for  the user

  const  token = await jwt.sign({id:user._id,email:user.email},
    process.env.JWT_SECRET,{expiresIn:'30m'})

    res.status(200).json({
      message:'login successfully',
      token

    })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
  }
}

exports.allUsers =async(req,res)=>{
  try {
     const users = await userModel.find()
     res.status(200).json({
      message:'all users',
      data:users
       
     })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

exports.oneUser = async(req,res)=>{
  try {
    const {id} = req.params
     const user = await userModel.findById(id)
     if(!user){
      return res.status(404).json({
        message:'user not found'
      })
     }
     res.status(200).json({
      message:'user found',
      data:user
     })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

exports.updateUser = async(req,res)=>{
  try {
    const {id} = req.params
    const{fullName,password,phoneNumber,email}= req.body;

    const updateData = {
      fullName,
      email,
      phoneNumber,
      password
    }
    const updateUser = await userModel.findByIdAndUpdate(id,updateData,{new:true})

    if(!updateUser){
      return res.status(404).json({
        message:'user not found'
      })
    }
    res. status(200).json({
      message:'user updated succesfully',
      data:updateUser

    })
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}
exports.deleteUser = async(req,res)=>{
  try {

const {id}=req.params

const user = await userModel.findByIdAndDelete(id)
if(!user){
  return res.status(404).json({
    message:'user deleted sucessfully'
  })
}
 
  } catch (error) {
    res.status(500).json({
      message:error.message
    })
    
  }
}

