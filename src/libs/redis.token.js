const TokenModel = require("../apps/models/token")
const RedisClient = require("../common/init.redis")
const { jwtDecode } = require("jwt-decode")

exports.addTokenToRedis = async (customerId) => {
    const token = await TokenModel.findOne({ customerId })
    if (!token) {
        const error = new Error("No token found this customer")
        error.statusCode = 404
        throw error
    }
    const { accessToken, refreshToken } = token
    const decodedAccessToken = jwtDecode(accessToken)
    if (decodedAccessToken.exp > Date.now() / 1000) {
        await RedisClient.set(
            `tb_${accessToken}`, "revoked",
            { EXAT: decodedAccessToken.exp }
        )
    }
    const decodedRefreshToken = jwtDecode(refreshToken)
    if (decodedRefreshToken.exp > Date.now() / 1000) {
        await RedisClient.set(
            `tb_${refreshToken}`, "revoked",
            { EXAT: decodedRefreshToken.exp }
        )
    }
}