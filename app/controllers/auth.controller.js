import axios from "axios";
import dotenv from  "dotenv";

dotenv.config();

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

export const googleAuthLogin = (req, res) => {
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: GOOGLE_REDIRECT_URI,
    response_type: "code",
    scope: "openid email profile"
  });

  res.redirect("https://accounts.google.com/o/oauth2/v2/auth?" + params.toString());
};

export const googleAuthCallback = async (req, res) => {
  const code = req.query.code;

  const tokenResponse = await axios.post(
    "https://oauth2.googleapis.com/token",
    {
      code,
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      redirect_uri: GOOGLE_REDIRECT_URI,
      grant_type: "authorization_code"
    }
  );

  const { id_token, access_token } = tokenResponse.data;

  const userInfo = await axios.get(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    { headers: { Authorization: `Bearer ${access_token}` } }
  );

  const { name, email, picture } = userInfo.data;

  res.redirect(`/auth/success?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&picture=${encodeURIComponent(picture)}&token=${encodeURIComponent(id_token)}`);
};

export const googleAuthSuccess = (req, res) => {
  res.sendFile(process.cwd() + "/public/success.html");
};
