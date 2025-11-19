const TokenModel = require("../apps/models/token")
const { addTokenToRedis } = require("../libs/redis.token")

exports.storeCustomerToken = async (customerId, accessToken, refreshToken) => {
    const token = await TokenModel.findOne({ customerId })
    if (token) this.deleteCustomerToken(customerId)
    await TokenModel.create({ customerId, accessToken, refreshToken })
}

exports.deleteCustomerToken = async (customerId) => {
    const token = await TokenModel.findOne({ customerId })
    if (!token) {
        const error = new Error("No token found this customer")
        error.statusCode = 404
        throw error
    }
    await addTokenToRedis(customerId)
    await TokenModel.deleteOne({ customerId })
}