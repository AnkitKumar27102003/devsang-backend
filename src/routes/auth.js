const express = require("express")
const bcrypt = require("bcrypt")

const User = require("../models/user")
const { signupValidation } = require("../utils/validation")

const authRouter = express.Router();

//Signup
authRouter.post("/signup", async (req, res) => {

    const {firstName, lastName, emailId, password} = req.body

    try {

        //validation
        signupValidation(req);

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = new User({
            firstName,
            lastName,
            emailId,
            password : hashedPassword
        })
        await user.save();
        res.send("Signup succesfully")
    }
    catch(err) {
        res.status(400).send("Something went wrong : " + err.message)
    }
})

//Login
authRouter.post("/login", async (req,res) => {

    const {emailId, password} = req.body

    try {

    const user = await User.findOne({emailId})

    if(!user) {
        throw new Error("Invalid Credentials")
    }

    const isPasswordMatched = await user.validatePassword(password)

    if(!isPasswordMatched){
        throw new Error("Invalid Credentials")
    }

    const token = await user.getJWT()
    
    res.cookie("token", token, {
     expires: new Date(Date.now() + 900000)
    })
    
    res.send("Login successfully")
}catch(err) {
    res.status(401).send("Something went wrong " + err.message)
}
})

authRouter.post("/logout", (req,res) => {
    res.cookie("token" , null , {
     expires: new Date(Date.now())
    })

    res.send("Logout successfully")
})

module.exports = authRouter;

