const { origin } = require("./config/session");
const express = require("express");
const cookieParser = require('cookie-parser')
const connectDB = require("./config/database")
const cors = require("cors")


const app = express()


app.use(
  cors({
    origin,
    credentials: true,
  })
);


// CORS alone does not prevent cross-origin form submissions.
app.use((req, res, next) => {
    const source = req.get("Origin");
    if (!["GET", "HEAD", "OPTIONS"].includes(req.method) && source && source !== origin) {
        return res.status(403).json({ message: "Origin not allowed." });
    }
    next();
});

app.use(express.json())
app.use(cookieParser())


const authRouter = require("./routes/auth")
const profileRouter = require("./routes/profile")
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");


app.use("/", authRouter)
app.use("/", profileRouter)
app.use("/", requestRouter)
app.use("/", userRouter)

require("./utils/cronjob")


if (require.main === module) {
    connectDB().then(() => {
        app.listen(3000, () => console.log("Listening on port 3000"));
    }).catch(() => {
        console.error("Database connection failed.");
        process.exitCode = 1;
    });
}

module.exports = app;
