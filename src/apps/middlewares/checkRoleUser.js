const jwt = require("jsonwebtoken")
const config = require("config")

exports.authorizedRole = (allowedRoles) => {
    return (req, res, next) => {
        const token = req.headers.authorization?.split(" ")[1]
        if (!token) return res.status(401).json({
            status: "error",
            message: "Invalid user access token"
        })
        jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decoded) => {
            if (err) {
                if (err.name === "TokenExpiredError") return res.status(401).json({
                    status: "error",
                    message: "User access token expired"
                })
                return res.status(401).json({
                    status: "error",
                    message: "Invalid user access token"
                })
            }
            if (!allowedRoles.includes(decoded.role)) return res.status(401).json({
                status: "error",
                message: "Forbidden: insufficient role"
            })
            next()
        })
    }
}