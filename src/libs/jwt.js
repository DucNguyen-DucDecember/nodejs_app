const jwt = require("jsonwebtoken")
const config = require("config")

exports.generateAccessToken = (payload) =>
    jwt.sign(
        {
            id: payload.id || payload._id,
            email: payload.email
        }, config.get("app.jwtAccessKey"),
        { expiresIn: "30s" }
    )


exports.generateRefreshToken = (payload) =>
    jwt.sign(
        {
            id: payload.id || payload._id,
            email: payload.email
        }, config.get("app.jwtRefreshKey"),
        { expiresIn: "1d" }
    )

exports.generateUserAccessToken = (payload) =>
    jwt.sign(
        {
            id: payload.id || payload._id,
            email: payload.email,
            role: payload.role
        }, config.get("app.jwtAccessKey"),
        {
            expiresIn: "30s"
        }
    )

exports.generateUserRefreshToken = (payload) =>
    jwt.sign(
        {
            id: payload.id || payload._id,
            email: payload.email,
            role: payload.role
        }, config.get("app.jwtRefreshKey"),
        {
            expiresIn: "1d"
        }
    )
