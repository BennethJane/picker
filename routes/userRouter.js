const router = require('express').Router()

const {signUp, allUsers, oneUser, deleteUser, updateUser,verifyEmail, resendOTP,login} = require('../controllers/userController')


router.post('/register',signUp)

router.get('/allUser',allUsers)

router.get('/user/:id',oneUser)

router.patch('/user/:id',updateUser)

router.delete('/user/:id',deleteUser)

router.post('/verify',verifyEmail)

router.post('/resend-otp',resendOTP)

router.post('/login',login)


module.exports = router