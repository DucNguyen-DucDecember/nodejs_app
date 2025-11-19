const mongoose = require("../../common/init.mongo")()
const orderSchema = new mongoose.Schema({
    customer_id: {
        type: mongoose.Types.ObjectId,
        default: null
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true,
        min: 1
    },
    status: {
        type: String,
        enum: ["pending", "confirmed", "shipping", "delivered", "canceled"],
        default: "pending"
    },
    items: [
        {
            prd_id: {
                type: String,
                required: true
            },
            qty: {
                type: Number,
                required: true,
                min: 1
            },
            price: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ]
}, { timestamps: true })

const OrderModel = mongoose.model("Orders", orderSchema, "orders")
module.exports = OrderModel