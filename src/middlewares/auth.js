const jwt = require('jsonwebtoken');
const User = require("../models/user")


const userAuth = async (req,res, next)=> {
    try {
    
    const {token } = req.cookies;

    if(!token) {
        throw new Error("Token Id is not valid")
    }

    const decodeObj = await jwt.verify(token, "Ankit@132")

    const {_id} = decodeObj

    const user = await User.findById(_id)

    if(!user) {
        throw new Error("User doesn't Exist")
    }

    req.user = user
    next()
   }
   catch(err){
    res.status(400).send("ERROR : " + err.message)
   }
}

module.exports = {
    userAuth
}