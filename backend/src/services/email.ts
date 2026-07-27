import nodemailer from 'nodemailer';
import logger from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
  port: Number(process.env.SMTP_PORT) || 2525,
  auth: {
    user: process.env.SMTP_USER || 'mock_user',
    pass: process.env.SMTP_PASS || 'mock_pass'
  }
});

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  try {
    const from = process.env.FROM_EMAIL || 'noreply@cloudvault-x.io';
    const info = await transporter.sendMail({ from, to, subject, html });
    logger.info(`Email sent to ${to} (MessageID: ${info.messageId})`);
    return true;
  } catch (error) {
    logger.error(`Failed to send email to ${to}`, { error });
    return false;
  }
}
