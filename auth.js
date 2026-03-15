const router = require('express').Router()
const { User } = require('./model')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
require('dotenv').config()

router.post('/signup',async(req,res)=>{
    const exists = await User.findOne({username:req.body.username})
    if (exists)
        return res.status(400).json({error:`${req.body.username} already exists`})

    const newUser = new User(req.body)
    await newUser.save()
    res.json({"message":`${newUser.username} has signed up succesfully`})
})

router.post('/signin',async(req,res)=>{
    const {username, password} = req.body
    const exists = await User.findOne({ username })

    if(!exists || !(await bcrypt.compare(password, exists.password)))
        return res.status(401).send(`Unauthorised ${username}`)


    const payload = {
        id: exists._id,
        role: exists.role
    }

    //token creation
    const secret = Buffer.from(process.env.JWT_SECRET, 'base64').toString('utf-8')
    const token = jwt.sign(payload, secret, { expiresIn: '1h' })

    res.json({"message": token })
})


module.exports = router
