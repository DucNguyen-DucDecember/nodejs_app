const UserModel = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("../../libs/jwt")
const { storeCustomerToken } = require("../../libs/token.service")
const { addTokenToRedis } = require("../../libs/redis.token")
const { deleteCustomerToken } = require("../../libs/token.service")

exports.register = async (req, res) => {
    try {
        const { email, password, role } = req.body
        const isEmail = await UserModel.findOne({ email })
        if (isEmail) return res.status(400).json({
            status: "error",
            message: "Email already existed"
        })
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await UserModel.create({ email, password: hashedPassword, role })
        return res.status(201).json({
            status: "success",
            message: "Register successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body
        const isEmail = await UserModel.findOne({ email })
        if (!isEmail) return res.status(400).json({
            status: "error",
            message: "Invalid email"
        })
        const isPassword = await bcrypt.compare(password, isEmail.password)
        if (!isPassword) return res.status(400).json({
            status: "error",
            message: "Invalid password"
        })
        if (isEmail && isPassword) {
            const userAccessToken = jwt.generateUserAccessToken(isEmail)
            const userRefreshToken = jwt.generateUserRefreshToken(isEmail)
            const { password, ...others } = isEmail.toObject()
            await storeCustomerToken(isEmail._id, userAccessToken, userRefreshToken)
            res.cookie("userRefreshToken", userRefreshToken,
                {
                    httpOnly: true,
                    secure: false,
                    sameSite: "Strict",
                    maxAg: 24 * 60 * 60 * 1000
                }
            )
            return res.status(200).json({
                status: "success",
                message: "Login successfully",
                data: others,
                userAccessToken
            })
        }
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.me = async (req, res) => {
    try {
        const { user } = req
        return res.status(200).json({
            status: "error",
            message: "Get profile user successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.refreshToken = async (req, res) => {
    try {
        const { decoded } = req
        const userAccessToken = jwt.generateUserAccessToken(decoded)
        return res.status(200).json({
            status: "success",
            message: "Refresh user access token successfully",
            data: userAccessToken
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.findAll = async (req, res) => {
    try {
        const users = await UserModel.find().select("-password")
        return res.status(200).json({
            status: "success",
            message: "Get users successfully",
            data: users
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.findOne = async (req, res) => {
    try {
        const { id } = req.params
        const user = await UserModel.findById(id).select("-password")
        return res.status(200).json({
            status: "success",
            messag: "Get user successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.update = async (req, res) => {
    try {
        const { role } = req.body
        const { id } = req.params
        const user = await UserModel.findByIdAndUpdate(id, { role }, { new: true })
        return res.status(200).json({
            status: "success",
            message: "Update user successfully",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.delete = async (req, res) => {
    try {
        const { id } = req.params
        await UserModel.deleteOne({ _id: id })
        return res.status(200).json({
            status: "success",
            message: "Delete user successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.logout = async (req, res) => {
    try {
        const { user } = req
        await addTokenToRedis(user._id)
        await deleteCustomerToken(user._id)
        return res.status(200).json({
            status: "success",
            message: "Logout successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}