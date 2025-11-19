const UserModel = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const redisClient = require("../../common/init.redis")

// ------------------------------------------------------
// 1. FORGOT PASSWORD (GỬI OTP)
// ------------------------------------------------------
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        const defaultMsg = {
            status: "success",
            message: "If this email exists, reset instructions have been sent."
        };

        const user = await UserModel.findOne({ email });
        if (!user) return res.status(200).json(defaultMsg);

        // Tạo OTP 6 số
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Lưu vào Redis 5 phút
        await redisClient.setEx(`otp_${email}`, 300, otp);

        console.log("OTP gửi email:", otp);

        return res.status(200).json(defaultMsg);

    } catch (error) {
        return res.status(500).json({ status: "error", message: error.message });
    }
};


// ------------------------------------------------------
// 2. VERIFY OTP
// ------------------------------------------------------
exports.verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const storedOtp = await redisClient.get(`otp_${email}`);
        if (!storedOtp) {
            return res.status(400).json({
                status: "error",
                message: "OTP expired"
            });
        }

        if (storedOtp !== otp) {
            return res.status(400).json({
                status: "error",
                message: "Invalid OTP"
            });
        }

        await redisClient.del(`otp_${email}`);

        const resetToken = jwt.sign(
            { email },
            process.env.JWT_RESET_KEY,
            { expiresIn: "10m" }
        );

        return res.status(200).json({
            status: "success",
            message: "OTP verified",
            resetToken
        });

    } catch (error) {
        return res.status(500).json({ status: "error", message: error.message });
    }
};


// ------------------------------------------------------
// 3. RESET PASSWORD
// ------------------------------------------------------
exports.resetPassword = async (req, res) => {
    try {
        const { newPassword } = req.body;
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(400).json({
                status: "error",
                message: "Missing reset token"
            });
        }

        if (!newPassword || newPassword.length < 6) {
            return res.status(400).json({
                status: "error",
                message: "Password must be at least 6 characters"
            });
        }

        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_RESET_KEY);
        } catch (err) {
            return res.status(401).json({
                status: "error",
                message: "Reset token expired or invalid"
            });
        }

        const user = await UserModel.findOne({ email: decoded.email });
        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;
        await user.save();

        return res.status(200).json({
            status: "success",
            message: "Password reset successfully"
        });

    } catch (error) {
        return res.status(500).json({ status: "error", message: error.message });
    }
};