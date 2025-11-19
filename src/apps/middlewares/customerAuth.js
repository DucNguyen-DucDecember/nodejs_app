const jwt = require("jsonwebtoken")
const config = require("config")
const CustomerModel = require("../models/customer")
const RedisClient = require("../../common/init.redis")

exports.verifyAccessToken = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) return res.status(401).json({
        status: "error",
        message: "Invalid access token"
    })
    const isTokenBlackList = await RedisClient.get(`tb_${token}`)
    if (isTokenBlackList) return res.status(401).json({
        status: "error",
        message: "Access token has been revoked"
    })
    jwt.verify(token, config.get("app.jwtAccessKey"), async (err, decoded) => {
        if (err) {
            if (err.name === "TokenExpiredError") return res.status(401).json({
                status: "error",
                message: "Access token expired"
            })

            return res.status(401).json({
                status: "error",
                message: "Invalid access token"
            })
        }
        const customer = await CustomerModel.findById(decoded.id).select("-password")
        req.customer = customer
        next()
    })
}

exports.verifyRefreshToken = async (req, res, next) => {
    const token = req.cookies.refreshToken
    if (!token) return res.status(401).json({
        status: "error",
        message: "Invalid refresh token"
    })
    const isTokenBlackList = await RedisClient.get(`tb_${token}`)
    if (isTokenBlackList) return res.status(401).json({
        status: "error",
        message: "Refresh token has been revoked"
    })
    jwt.verify(token, config.get("app.jwtRefreshKey"), async (err, decoded) => {
        if (err) {
            if (err.name === "TokenExpiredError") return res.status(401).json({
                status: "error",
                message: "Access token expired"
            })

            return res.status(401).json({
                status: "error",
                message: "Invalid access token"
            })
        }
        req.decoded = decoded
        next()
    })
}