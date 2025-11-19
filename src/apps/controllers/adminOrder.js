const OrderModel = require("../models/order")
const paginate = require("../../libs/paginate")

exports.filterOrders = async (req, res) => {
    try {
        const query = {}
        if (req.query.id) query._id = req.query.id
        if (req.query.status) query.status = req.query.status
        const orders = await OrderModel.find(query)
        return res.status(200).json({
            status: "success",
            message: "Filter orders successfully",
            data: orders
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
        const { status } = req.body
        const order = await OrderModel.findByIdAndUpdate(id, { status }, { new: true })
        return res.status(200).json({
            status: "success",
            message: "Update order successfully",
            data: order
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
        const order = await OrderModel.findByIdAndDelete(id)
        return res.status(200).json({
            status: "success",
            message: "Delete order successully",
            data: order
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
        const query = {}
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = page * limit - limit
        const orders = await OrderModel.find().limit(limit).skip(skip)
        return res.status(200).json({
            status: "success",
            message: "Get orders successfully",
            data: orders,
            pages: await paginate(page, limit, query, OrderModel)
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}