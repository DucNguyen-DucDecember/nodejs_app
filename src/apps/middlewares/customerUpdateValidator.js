const { body, validationResult } = require("express-validator")

const customerUpdateRules = [
    body("fullName").notEmpty().withMessage("Fullname is required"),
    body("phone").notEmpty().withMessage("Phone is required"),
    body("address").notEmpty().withMessage("Address is required"),
    body("email").isEmail().withMessage("Invalid email"),
]

const customerUpdateValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { customerUpdateRules, customerUpdateValidator }