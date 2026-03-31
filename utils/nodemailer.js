const nodemailer = require("nodemailer");

console.log(process.env.SMTP_HOST)
// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
//   service:'process.env.SMTP_SERVICE',
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});
// console.log (transporter)
const sendMail = async (option)=>{
    try {
  const info = await transporter.sendMail({
    from: `"The curve Africa" <${process.env.SMTP_USER}>`, // sender address
    to: option.email, // list of recipients
    subject: option.subject, // subject line
    html: option.html, // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", option.email);
} catch (err) {
  console.error("Error while sending mail:", err);
}


 }

 module.exports = sendMail