export const mailConfig = {
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },

  from: process.env.EMAIL_FROM || 'Task System <no-reply@gmail.com>',

  secure: false,

  tls: {
    rejectUnauthorized: false,
  },
};