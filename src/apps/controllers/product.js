const ProductModel = require("../models/product")
const paginate = require("../../libs/paginate")
const fs = require("fs")
const config = require("config")

exports.findAll = async (req, res) => {
    try {
        const query = {}
        if (req.query.category_id) query.category_id = req.query.category_id
        if (req.query.is_fetured) query.is_fetured = req.query.is_fetured
        if (req.query.keyword) query.$text = { $search: req.query.keyword }
        const limit = Number(req.query.limit) || 10
        const page = Number(req.query.page) || 1
        const skip = page * limit - limit
        const products = await ProductModel.find(query).skip(skip).limit(limit)
        return res.status(200).json({
            status: "success",
            message: "Get categories successfully",
            data: products,
            pages: await paginate(page, limit, query, ProductModel)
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
        const product = await ProductModel.findById(id)
        return res.status(200).json({
            status: "success",
            message: "Get category successfully",
            data: product
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.create = async (req, res) => {
    try {
        const { body, file } = req
        fs.renameSync(file.path, `${config.get("app.productUpload")}/${file.originalname}`)
        const product = await ProductModel.create({
            category_id: body.category_id,
            name: body.name,
            image: file.originalname,
            price: body.price,
            status: body.status,
            accessories: body.accessories,
            promotion: body.promotion,
            details: body.details
        })
        return res.status(201).json({
            status: "success",
            message: "Add product successfully",
            data: product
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
        const { body, file } = req
        const { id } = req.params
        let product = {
            category_id: body.category_id,
            name: body.name,
            image: file.originalname,
            price: body.price,
            status: body.status,
            accessories: body.accessories,
            promotion: body.promotion,
            details: body.details
        }
        fs.renameSync(file.path, `${config.get("app.productUpload")}/${file.originalname}`)
        await ProductModel.updateOne({ _id: id }, { $set: product }, { new: true })
        return res.status(201).json({
            status: "success",
            message: "Update product successfully"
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
        await ProductModel.deleteOne({ _id: id })
        return res.status(200).json({
            status: "success",
            meesgae: "Delete product successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}