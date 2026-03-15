const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
// collection to be created at cluster
const expenseSchema = mongoose.Schema({
    "expenseId": { type: String, required: true, unique: true },
    "userId": { type: String, required: true, ref: 'User' },
    "category": { type: String, required: true },
    "amount": { type: Number, required: true },
    "note": { type: String },
    "date": { type: Date, default: Date.now },
    "paymentMethod": { type: String, required: true }
})
const userSchema = mongoose.Schema({
    "username":{ type: String, required: true, unique: true },
    "password":{ type: String, required: true },
    "role":{
        type: String,
        enum: ['user'], //only user role allowed
        default:'user'
    }
})

userSchema.pre('save',async function(){
    if(!this.isModified('password')) return
    const salted = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salted)
})

const expense = mongoose.model("expense",expenseSchema)
const User = mongoose.model("user",userSchema)
   
module.exports = {expense,User}

