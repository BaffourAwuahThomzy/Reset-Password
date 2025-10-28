const { google } = require("googleapis");
const readline = require("readline");

const CLIENT_ID = "499752491855-vhec8vusocrkk7msfpkerstdj2gmrb9a.apps.googleusercontent.com";
const CLIENT_SECRET = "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";
const REDIRECT_URI = "http://localhost:4000/oauth2callback";

const oAuth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

// Ask Gmail API for permission to send emails
const SCOPES = ["https://www.googleapis.com/auth/gmail.send"];

const authUrl = oAuth2Client.generateAuthUrl({
  access_type: "offline",
  scope: SCOPES,
});

console.log("Authorize this app by visiting this url:\n", authUrl);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Paste the code from the page here: ", async (code) => {
  try {
    const { tokens } = await oAuth2Client.getToken(code);
    console.log("Your tokens:\n", tokens);
    rl.close();
  } catch (err) {
    console.error("Error retrieving access token", err);
    rl.close();
  }
});
