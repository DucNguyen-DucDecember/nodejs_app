const jwt = require("jsonwebtoken")
const redisClient = require("../../common/init.redis")
const config = require("config")
const UserModel = require("../models/user")

exports.verifyUserAccessToken = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({
        status: "error",
        message: "Invalid user access token"
    })
    const accessTokenBlackList = await redisClient.get(`tb_${token}`)
    if (accessTokenBlackList) return res.status(401).json({
        status: "error",
        message: "User access token has been revoked"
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
        const user = await UserModel.findById(decoded.id).select("-password")
        req.user = user
        next()
    })
}

exports.verifyUserRefreshToken = async (req, res, next) => {
    const token = req.cookies.userRefreshToken
    if (!token) return res.status(401).json({
        status: "error",
        message: "Invalid user refresh token"
    })
    const accessTokenBlackList = await redisClient.get(`tb_${token}`)
    if (accessTokenBlackList) return res.status(401).json({
        status: "error",
        message: "User refresh token has been revoked"
    })
    jwt.verify(token, config.get("app.jwtRefreshKey"), async (err, decoded) => {
        if (err) {
            if (err.name === "TokenExpiredError") return res.status(401).json({
                status: "error",
                message: "User refresh token expired"
            })
            return res.status(401).json({
                status: "error",
                message: "Invalid user refresh token"
            })
        }
        req.decoded = decoded
        next()
    })
}