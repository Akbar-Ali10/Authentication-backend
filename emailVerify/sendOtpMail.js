import nodemailer from "nodemailer";
import "dotenv/config"

export const sendOtpMail = async (email, otp) => {
    const transpoter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    })

    const mailOptions = {
        from: process.env.MAIL_USER,
        to: email,
        subject: "Password Reset OTP",
        html: `<p> Your OTP for password reset is: <b>${otp}</b>. IT is valid for 10 minutes.</p>`
    }

    await transpoter.sendMail(mailOptions);
}