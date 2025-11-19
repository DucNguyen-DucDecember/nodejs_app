const CategoryModel = require("../models/category")

exports.findAll = async (req, res) => {
    try {
        const categories = await CategoryModel.find()
        return res.status(200).json({
            status: "success",
            message: "Get categories successfully",
            data: categories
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
        const category = await CategoryModel.findById(id)
        return res.status(200).json({
            status: "success",
            message: "Get category successfully",
            data: category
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
        const { name } = req.body
        const isName = await CategoryModel.findOne({ name })
        if (isName) return res.status(400).json({
            status: "error",
            message: "Category is already existed"
        })

        if (!isName) {
            const category = await CategoryModel.create({ name })
            return res.status(201).json({
                status: "success",
                message: "Create category successfully",
                data: category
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

exports.update = async (req, res) => {
    try {
        const { id } = req.params
        const { name } = req.body
        const isName = await CategoryModel.findOne({ name })
        if (isName) return res.status(400).json({
            status: "error",
            message: "Category is already existed"
        })
        const category = await CategoryModel.updateOne({ _id: id }, { name })
        return res.status(200).json({
            status: "success",
            messgae: "Update category successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.remove = async (req, res) => {
    try {
        const { id } = req.params
        const category = await CategoryModel.findByIdAndDelete(id)
        return res.status(200).json({
            status: "success",
            messgae: "Delete category successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}