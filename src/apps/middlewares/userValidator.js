const { body, validationResult } = require("express-validator")

const userRules = [
    body("password").notEmpty().withMessage("Password is required"),
    body("role").notEmpty().withMessage("Role is required"),
    body("email").isEmail().withMessage("Invalid email")
]

const userValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { userRules, userValidator }