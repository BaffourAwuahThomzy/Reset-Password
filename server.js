require("dotenv").config();
const express = require("express");
const { google } = require("googleapis");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));  

const oAuth2Client = new google.auth.OAuth2(
  process.env.CLIENT_ID,
  process.env.CLIENT_SECRET,
  process.env.REDIRECT_URI
);

oAuth2Client.setCredentials({ refresh_token: process.env.REFRESH_TOKEN });

async function sendMail(email) {
  const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

  const messageParts = [
    "From: Password Reset <yourgmail@gmail.com>",
    `To: ${email}`,
    "Subject: Password Reset Confirmation",
    "",
    "Click the link below to reset your password:",
    "http://localhost:4000/resetpage.html"
  ];
  const message = messageParts.join("\n");

  const encodedMessage = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: { raw: encodedMessage },
  });
}

app.post("/send-confirmation", async (req, res) => {
  try {
    await sendMail(req.body.email);
    res.json({ success: true, message: "Confirmation email sent." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error sending email." });
  }
});

app.listen(4000, () => console.log("🚀 Server running at http://localhost:4000"));
