const jwt = require('jsonwebtoken')
require('dotenv').config()

// Middleware to check if token is valid
const tokenCheck = (req, res, next) => {
    const header = req.headers['authorization']
    if (!header) return res.status(403).json({ error: 'Token missing' })

    const token = header.split(" ")[1] // Remove "Bearer "

    try {
        const secret = Buffer.from(process.env.JWT_SECRET, 'base64').toString('utf-8')
        const decoded = jwt.verify(token, secret)
        req.user = decoded // Store user payload (id, role) in request
        next()
    } catch (err) {
        res.status(403).json({ error: 'Invalid or expired token' })
    }
}

// Middleware to check if user has the correct role (only "user" role allowed in your app)
const roleCheck = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access denied. Role not authorized.' })
        }
        next()
    }
}

module.exports = { tokenCheck, roleCheck }

