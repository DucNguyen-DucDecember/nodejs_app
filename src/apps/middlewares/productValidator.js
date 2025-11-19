const { body, validationResult } = require("express-validator")

const productRules = [
    body("category_id").notEmpty().withMessage("Catefory_id is required"),
    body("name").notEmpty().withMessage("Name is required"),
    body("price").notEmpty().withMessage("Price is required"),
    body("status").notEmpty().withMessage("Status is required"),
    body("accessories").notEmpty().withMessage("Accessories is required"),
    body("promotions").notEmpty().withMessage("Promotions is required"),
    body("details").notEmpty().withMessage("Details is required")
]

const productValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { productRules, productValidator }