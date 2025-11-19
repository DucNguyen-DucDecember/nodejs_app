const { body, validationResult } = require("express-validator")

const userUpdateRules = [
    body("role").notEmpty().withMessage("Role is required")
]

const userUpdateValidator = (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) return res.status(400).json({
        status: "error",
        errors: errors.array()
    })

    next()
}

module.exports = { userUpdateRules, userUpdateValidator }