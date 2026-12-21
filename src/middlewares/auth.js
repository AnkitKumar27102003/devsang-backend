const jwt = require("jsonwebtoken");
const User = require("../models/user");

async function userAuth(req, res, next) {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ message: "Please log in." });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        if (typeof payload?._id !== "string" || !/^[a-f0-9]{24}$/i.test(payload._id) || !payload.exp) {
            return res.status(401).json({ message: "Invalid session." });
        }
        const user = await User.findById(payload._id).select("-password");
        if (!user) return res.status(401).json({ message: "Session no longer valid." });
        req.user = user;
    } catch (err) {
        if (err instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: "Session expired. Please log in again." });
        }
        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: "Invalid session." });
        }
        return res.status(500).json({ message: "Unable to verify session." });
    }
    next();
}

module.exports = { userAuth };
