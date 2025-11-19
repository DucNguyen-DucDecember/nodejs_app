module.exports = {
    serverPort: process.env.SERVER_PORT,
    prefixApiVer: process.env.PREFIX_API_VER,
    jwtAccessKey: process.env.JWT_ACCESS_KEY,
    jwtRefreshKey: process.env.JWT_REFRESH_KEY,
    uploadFile: `${__dirname}/../src/uploads`,
    productUpload: `${__dirname}/../src/public/uploads/product`,
    bannerUpload: `${__dirname}/../src/public/uploads/banner`
}