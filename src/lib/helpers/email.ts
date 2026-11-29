import {transporter} from "@/lib/nodemailer"


interface EmailOptions {
  to: string;
  subject: string;
  html?: string;
  text?: string;
}

export const sendEmail = async (options: EmailOptions) => {
  await transporter.sendMail({
    from: process.env.SMTP_FROM_EMAIL,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text
  });
};