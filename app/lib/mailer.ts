import nodemailer from 'nodemailer';

const port = Number(process.env.SMTP_PORT) || 587;

export const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465, // 465 uses implicit TLS; 587 upgrades via STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const MAIL_FROM =
  process.env.SMTP_FROM || `Paynexa <${process.env.SMTP_USER}>`;
