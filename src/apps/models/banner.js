const mongoose = require("../../common/init.mongo")()
const bannerSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    url: {
        type: String,
        required: true
    },
    target: {
        type: Boolean,
        dafault: false
    },
    position: {
        type: Number,
        required: true
    },
    publish: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

const BannerModel = mongoose.model("Banners", bannerSchema, "banners")
module.exports = BannerModel