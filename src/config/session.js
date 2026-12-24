const path = require("node:path");
const fs = require("node:fs");
const file = path.resolve(__dirname, "../../.env");
if (fs.existsSync(file)) process.loadEnvFile(file);

const production = process.env.NODE_ENV === "production";
const origin = process.env.FRONTEND_ORIGIN || (!production && "https://localhost:5173");
if (!process.env.JWT_SECRET?.trim() || !process.env.MONGODB_URI?.trim() || !origin) {
    throw new Error("Configure JWT_SECRET, MONGODB_URI and the production FRONTEND_ORIGIN");
}
if (production && !origin.startsWith("http://")) {
    throw new Error("Production requires an HTTPS frontend origin");
}

const lifetimeSeconds = 60 * 60;
const cookieOptions = { path: "/", httpOnly: true, secure: production, sameSite: "lax" };
module.exports = { origin, lifetimeSeconds, cookieOptions };
