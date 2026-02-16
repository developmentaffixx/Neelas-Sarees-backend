const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
    try {
        // Create a transporter
        // NOTE: For development, you can use Mailtrap or Ethereal
        // For production, use Gmail (with App Password), SendGrid, or SES
        const transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE || 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        const mailOptions = {
            from: `"Neelas Sarees" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.messageId);
        return info;
    } catch (error) {
        console.error('Email send error:', error);
        // We don't throw error here to avoid breaking the main order flow
        // if email fails but order was saved successfully.
        return null;
    }
};

module.exports = sendEmail;
