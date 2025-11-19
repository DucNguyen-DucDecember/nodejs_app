const OrderModel = require("../models/order")
const ProductModel = require("../models/product")
const sendMail = require("../../email/mail")
const config = require("config")
const paginate = require("../../libs/paginate")

exports.create = async (req, res) => {
    try {
        const { customer } = req
        let customerInfo = {}
        if (customer) {
            customerInfo = {
                customerId: customer._id,
                fullName: customer.fullName,
                email: customer.email,
                phone: customer.phone,
                address: customer.address
            }
        } else {
            const { fullName, email, phone, address } = req.body
            customerInfo = { fullName, email, phone, address }
        }
        let totalPrice = 0
        let orderItems = []
        let orderMail = []
        const { items } = req.body
        for (let item of items) {
            const product = await ProductModel.findById(item.prd_id)
            if (!product) return res.status(400).json({
                status: "error",
                message: `Product ${item.prd_id} not found`
            })
            totalPrice += product.price * item.qty
            orderItems.push({
                prd_id: item.prd_id,
                qty: item.qty,
                price: product.price
            })
            orderMail.push({
                name: product.name,
                qty: item.qty,
                price: product.price
            })
        }
        const order = await OrderModel.create({
            ...customerInfo, totalPrice, items: orderItems
        })
        await sendMail(`${config.get("mail.mailTemplate")}/mail-order.ejs`, { ...customerInfo, totalPrice, items: orderMail, subject: "Xac nhan don hang ne :)))" })
        return res.status(201).json({
            status: "success",
            message: "Create order successfully",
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

exports.findByCustomerId = async (req, res) => {
    try {
        const query = {}
        if (req.customer) {
            const { id } = req.customer
            query.customerId = id
        } else
            query.customerId = null
        const page = Number(req.query.number) || 1
        const limit = Number(req.query.limit) || 10
        const skip = page * limit - limit
        const orders = await OrderModel.find(query).limit(limit).skip(skip)
        return res.status(200).json({
            status: "success",
            message: "Get orders by customerId successfully",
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

exports.findOne = async (req, res) => {
    try {
        const { id } = req.params
        const order = await OrderModel.findById(id)
        return res.status(200).json({
            status: "success",
            message: "Get order successfully",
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