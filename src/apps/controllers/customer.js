const CustomerModel = require("../models/customer")
const bcrypt = require("bcrypt")
const jwt = require("../../libs/jwt")
const { storeCustomerToken, deleteCustomerToken } = require("../../libs/token.service")
const { addTokenToRedis } = require("../../libs/redis.token")

exports.register = async (req, res) => {
    try {
        const { fullName, email, password, phone, address } = req.body
        const isEmail = await CustomerModel.findOne({ email })
        if (isEmail) return res.status(400).json({
            status: "error",
            message: "Email already existed"
        })
        const hashedPassword = await bcrypt.hash(password, 10)
        const customer = await CustomerModel.create({ fullName, email, password: hashedPassword, phone, address })
        return res.status(201).json({
            status: "success",
            message: "Register successfully",
            data: customer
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
        const isEmail = await CustomerModel.findOne({ email })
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
            const accessToken = await jwt.generateAccessToken(isEmail)
            const refreshToken = await jwt.generateRefreshToken(isEmail)
            storeCustomerToken(isEmail._id, accessToken, refreshToken)
            const { password, ...others } = isEmail.toObject()
            res.cookie("refreshToken", refreshToken,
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
                accessToken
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

exports.getMe = async (req, res) => {
    try {
        const { customer } = req
        return res.status(200).json({
            status: "success",
            message: "Get profile customer successfully",
            data: customer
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
        const accessToken = jwt.generateAccessToken(decoded)
        return res.status(200).json({
            status: "success",
            message: "Refreshed access token successfully",
            accessToken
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
        const { customer } = req
        await addTokenToRedis(customer.id)
        await deleteCustomerToken(customer.id)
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

exports.update = async (req, res) => {
    try {
        const { id } = req.params
        const { fullName, phone, address } = req.body
        const customer = await CustomerModel.findByIdAndUpdate(id, { fullName, phone, address }, { new: true })
        return res.status(200).json({
            status: "success",
            message: "Update customer successfully",
            data: customer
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
        await CustomerModel.findByIdAndDelete(id)
        return res.status(200).json({
            status: "success",
            message: "Delete customer successfully"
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
        const customers = await CustomerModel.find().select("-password")
        return res.status(200).json({
            status: "success",
            message: "Get customers successfully",
            data: customers
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}