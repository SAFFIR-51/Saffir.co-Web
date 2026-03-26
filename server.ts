import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "모든 필드를 입력해주세요." });
  }

  try {
    await transporter.sendMail({
      from: `"SAFFIR Contact" <${process.env.GMAIL_USER}>`,
      to: "saffir.co@gmail.com",
      replyTo: email,
      subject: `[SAFFIR] ${name}님의 프로젝트 문의`,
      text: `보낸 사람: ${name}\n이메일: ${email}\n\n${message}`,
      html: `
        <h3>새로운 프로젝트 문의</h3>
        <p><strong>이름:</strong> ${name}</p>
        <p><strong>이메일:</strong> ${email}</p>
        <hr />
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
    });
    res.json({ success: true });
  } catch (err) {
    console.error("메일 전송 실패:", err);
    res.status(500).json({ error: "메일 전송에 실패했습니다." });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
