const { createClient } = require("redis");

const client = createClient({
    username: 'default',
    password: 'gNQrQTiCWkytaM8jXrhyPczrX5QBe3fd',
    socket: {
        host: 'redis-14935.c80.us-east-1-2.ec2.cloud.redislabs.com',
        port: 14935
    }
});

client
    .on('error', err => console.log('Redis Client Error', err))
    .on("connect", () => console.log("Redis connected"))
client.connect();

module.exports = client


