const { lifetimeSeconds, cookieOptions } = require("../config/session");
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
        if (err.code === 11000) return res.status(409).json({ message: "Email already registered." });
        res.status(400).json({ message: "Check your registration details." });
    }
})

authRouter.post("/login", async (req, res) => {
    const { emailId, password } = req.body ?? {};
    try {
        if (typeof emailId !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Email and password are required." });
        }
        const user = await User.findOne({ emailId: emailId.trim().toLowerCase() });
        if (!user || !(await user.validatePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials." });
        }
        const token = await user.getJWT();
        res.cookie("token", token, { ...cookieOptions, maxAge: lifetimeSeconds * 1000 });
        const profile = user.toObject();
        delete profile.password;
        res.json(profile);
    } catch {
        res.status(500).json({ message: "Unable to log in." });
    }
});

authRouter.post("/logout", (req, res) => {
    res.clearCookie("token", cookieOptions);
    res.send("Logout successfully");
});

module.exports = authRouter;
