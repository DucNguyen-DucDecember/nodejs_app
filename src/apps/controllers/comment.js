const CommentModel = require("../models/comment")
const paginate = require("../../libs/paginate")
const filterBadWords = require("../../libs/filterBadWords")

exports.findByProductId = async (req, res) => {
    try {
        const { id } = req.params
        const query = {}
        query.product_id = id
        const sort = {}
        if (req.query.sort && req.query.sort === "true") sort._id = -1
        else sort._id = 1
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = page * limit - limit
        const comments = await CommentModel.find(query).limit(limit).skip(skip).sort(sort)
        return res.status(200).json({
            status: "success",
            message: "Get comments successfully",
            data: comments,
            pages: await paginate(page, limit, query, CommentModel)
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
        const { name, content, email } = req.body
        const { id } = req.params
        const newContent = filterBadWords(content)
        const comment = await CommentModel.create({ name, email, content: newContent, product_id: id })
        return res.status(201).json({
            status: "success",
            message: "Create comment successfully",
            data: comment
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}