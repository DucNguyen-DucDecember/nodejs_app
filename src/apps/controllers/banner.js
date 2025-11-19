const BannerModel = require("../models/banner")
const fs = require("fs")
const config = require("config")

exports.findAll = async (req, res) => {
    try {
        const banners = await BannerModel.find()
        return res.status(200).json({
            status: "success",
            message: "Get banners successfully",
            data: banners
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.findOne = async (req, res) => {
    try {
        const { id } = req.params
        const banner = await BannerModel.findById(id)
        return res.status(200).json({
            status: "success",
            message: "Get banners successfully",
            data: banner
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.create = async (req, res) => {
    try {
        const { body, file } = req
        fs.renameSync(file.path, `${config.get("app.bannerUpload")}/${file.originalname}`)
        const lastBanner = await BannerModel.findOne().sort({ position: -1 });
        const nextPosition = lastBanner ? lastBanner.position + 1 : 1;
        const banner = await BannerModel.create({
            image: file.originalname,
            url: body.url,
            position: nextPosition
        })
        return res.status(201).json({
            status: "success",
            message: "Add banner successfully",
            data: banner
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        })
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { body, file } = req;

        // Lấy banner cần update
        const banner = await BannerModel.findById(id);
        if (!banner) {
            return res.status(404).json({
                status: "error",
                message: "Banner not found"
            });
        }

        // Nếu có upload file → đổi ảnh
        if (file) {
            fs.renameSync(
                file.path,
                `${config.get("app.bannerUpload")}/${file.originalname}`
            );
            banner.image = file.originalname;
        }

        // Lưu lại position cũ
        const oldPosition = banner.position;
        const newPosition = body.position;

        // Cập nhật URL
        banner.url = body.url;

        // ====== CASE 1: Position thay đổi ======
        if (newPosition && newPosition != oldPosition) {

            if (newPosition < oldPosition) {
                // Ví dụ: 3 → 1
                await BannerModel.updateMany(
                    { position: { $gte: newPosition, $lt: oldPosition } },
                    { $inc: { position: 1 } }
                );
            } else {
                // Ví dụ: 1 → 3
                await BannerModel.updateMany(
                    { position: { $gt: oldPosition, $lte: newPosition } },
                    { $inc: { position: -1 } }
                );
            }

            banner.position = newPosition;
        }

        await banner.save();

        return res.status(200).json({
            status: "success",
            message: "Update banner successfully",
            data: banner
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params
        await BannerModel.findByIdAndDelete(id)
        return res.status(200).json({
            status: "success",
            message: "Delete banner successfully"
        })
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            error: error.message
        });
    }
}