const { body, validationResult } = require("express-validator")

const registerRules = [
    body("fullName").notEmpty().withMessage("Fullname is required"),
    body("password").notEmpty().withMessage("Password is required"),
    body("phone").notEmpty().withMessage("Phone is required"),
    body("address").notEmpty().withMessage("Address is required"),
    body("email").isEmail().withMessage("Invalid email"),
]

const registerValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { registerRules, registerValidator }