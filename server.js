const express = require('express')
require('dotenv').config()
const PORT = process.env.PORT || 2025
require('./database/database');
const userRouter = require('./routes/userRouter')

const app = express();


app.use(express.json)
app.use(userRouter)

app.listen(PORT,()=>{
    console.log(`connection esatblished sucessfully at PORT:${PORT}`)
})