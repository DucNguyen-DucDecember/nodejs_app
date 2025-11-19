const { body, validationResult } = require("express-validator")

const commentRules = [
    body("name").notEmpty().withMessage("Name is required"),
    body("content").notEmpty().withMessage("Content is required"),
    body("email").isEmail().withMessage("Invalid email")
]

const commentValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { commentRules, commentValidator }