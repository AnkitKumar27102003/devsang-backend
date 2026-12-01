const express = require("express")
const {userAuth} = require("../middlewares/auth")
const profileRouter = express.Router()

profileRouter.get("/profile",userAuth, async (req,res) => { 
    try {
         const user = req.user

         if(!user){
            throw new Error("please login")
         }
         
         res.send(user)
    }
    catch(err) {
        res.status(401).send("Something went wrong : " + err.message)
    }
    
})

module.exports = profileRouter