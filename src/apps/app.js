const express = require("express")
const app = express()
const bodyParser = require("body-parser")
const config = require("config")
const cookieParser = require("cookie-parser")
const redisClient = require("../common/init.redis")

app.use(bodyParser.json())
app.use(cookieParser())


app.use(config.get("app.prefixApiVer"), require("../routers/web"))
module.exports = app