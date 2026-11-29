const express = require("express");
const bcrypt = require("bcrypt")
const cookieParser = require('cookie-parser')
var jwt = require('jsonwebtoken');
const connectDB = require("./config/database")
const User = require("./models/user")
const { signupValidation } = require("./utils/validation")
const {userAuth} = require("./middlewares/auth")


const app = express()

app.use(express.json())
app.use(cookieParser())

//Signup
app.post("/signup", async (req, res) => {

    const {firstName, lastName, emailId, password} = req.body

    try {

        //validation
        signupValidation(req);

        const hashedPassword =await bcrypt.hash(password, 10)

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

app.post("/login", async (req,res) => {

    const {emailId, password} = req.body

    try {

    const user = await User.findOne({emailId})

    if(!user) {
        throw new Error("Invalid Credentials")
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password)

    if(!isPasswordMatched){
        throw new Error("Invalid Credentials")
    }

    const token = await jwt.sign({_id : user._id }, "Ankit@132", {
        expiresIn: '1h'
    })
    
    res.cookie("token", token, {
     expires: new Date(Date.now() + 900000)
    })
    
    res.send("Login successfully")
}catch(err) {
    res.status(401).send("Something went wrong " + err.message)
}
})

app.get("/profile",userAuth, async (req,res) => { 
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

app.post("/sendConnectionRequest" ,userAuth, (req,res) => {
    res.send("Connection send successfully")

})





connectDB().then(() => {
    console.log("Database is connected")
    app.listen(3000, ()=> {
    console.log("app is listening on port 3000")
})

}).
catch((err) => {
    console.log(err.message);
})


