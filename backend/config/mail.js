const nodemailer = require('nodemailer');
const env = require('./environment');

let transporter = null;

const getMailTransporter = () => {
  if (!env.emailHost || !env.emailUser || !env.emailPassword) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.emailHost,
      port: env.emailPort,
      secure: env.emailPort === 465,
      auth: {
        user: env.emailUser,
        pass: env.emailPassword
      }
    });
  }

  return transporter;
};

module.exports = { getMailTransporter };
