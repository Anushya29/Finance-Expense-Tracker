const mongoose = require('mongoose')
require('dotenv').config()


const connectDb = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("database is connected!!!!!!!!!!")
    }
    catch(err){
        console.error(err)
        process.exit(1)
    }
}

module.exports = connectDb
 
