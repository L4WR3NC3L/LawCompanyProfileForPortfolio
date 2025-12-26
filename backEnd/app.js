import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import nodemailer from "nodemailer"


dotenv.config()

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json())


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

app.post("/send-email", async (req, res) => {
  const { from, subject, message } = req.body

  try {
    const info = await transporter.sendMail({
      from: `"Law Web Company Profile" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: from,
      subject,
      text: message,
      html: `<p>${message}</p>`,
    })

    console.log("Email sent:", info.messageId)

    res.status(200).json({ success: true, message: "Email sent!" })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false, message: "Email failed" })
  }
})


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

