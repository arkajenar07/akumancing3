import "dotenv/config";
import nodemailer from "nodemailer";

const mailHost = process.env.MAIL_HOST;
const mailPort = Number(process.env.MAIL_PORT || 2525);
const mailUser = process.env.MAIL_USER;
const mailPass = process.env.MAIL_PASS;
const mailFrom = process.env.MAIL_FROM;

const mailConfigured = Boolean(
  mailHost && mailUser && mailPass && mailFrom
);

const transporter = mailConfigured
  ? nodemailer.createTransport({
      host: mailHost,
      port: mailPort,
      secure: mailPort === 465,
      auth: {
        user: mailUser,
        pass: mailPass
      },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000
    })
  : null;

export async function sendWelcomeEmail(email) {
  if (!transporter) {
    console.warn("Mailtrap belum dikonfigurasi. Welcome email dilewati.");
    return { skipped: true };
  }

  return transporter.sendMail({
    from: mailFrom,
    to: email,
    subject: "Welcome to Tempat Mancing Uhuy!",
    text: "Terima kasih telah mendaftar di Tempat Mancing Uhuy.",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Selamat datang!</h2>
        <p>Terima kasih telah membuat akun di <strong>Tempat Mancing Uhuy</strong>.</p>
        <p>Sekarang kamu dapat mengelola data tempat atau item milikmu.</p>
        <p>Selamat menggunakan aplikasi!</p>
      </div>
    `
  });
}