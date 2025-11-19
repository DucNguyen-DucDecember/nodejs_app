module.exports = {
    mailHost: process.env.MAIL_HOST,
    mailPort: process.env.MAIL_PORT,
    mailSecure: process.env.MAIL_SECURE,
    mailUser: process.env.MAIL_USER,
    mailPass: process.env.MAIL_PASS,
    mailFrom: process.env.MAIL_FROM,
    mailTemplate: `${__dirname}/../src/email/templates`
}