const express = require('express')
const app = express()
const mainRouter= require('./routes/index')
const port = 3000

app.use("/api/v1",mainRouter)
app.use('/api/v1/user',userRouter)