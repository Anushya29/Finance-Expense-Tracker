const app = require('express')()
const parser = require('body-parser')
const connectDb = require('./dbconfig')
const finance = require('./requirement')
const auth = require('./auth')
require('dotenv').config()


connectDb()
app.use(parser.json())
app.use('/expense',finance)
app.use('/auth',auth)

app.listen(8083,async()=>{
    console.log("Server running!!!!!!!!!")
})
