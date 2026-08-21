# Andhra Pradesh Government Welfare Schemes Portal (నవ్యాంధ్ర సూపర్ సిక్స్)

Official Citizen Welfare & Direct Benefit Transfer (DBT) Portal for Andhra Pradesh government schemes, featuring CM Sri Nara Chandrababu Naidu leadership vision, scheme eligibility wizard, instant citizen application receipts, APK download, and Telegram notifications.

---

## 🚀 Easy Deploy to Netlify

### Option 1: Deploy via GitHub / Git Repository (Recommended)

1. Push this repository to your **GitHub** / GitLab account.
2. Go to [Netlify Dashboard](https://app.netlify.com/) and click **"Add new site"** -> **"Import an existing project"**.
3. Select your GitHub repository.
4. Netlify will auto-detect the configuration from `netlify.toml`:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - **Functions Directory:** `netlify/functions`
5. Click **"Deploy Site"**.

---

### Option 2: Deploy via Netlify CLI

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login to your Netlify account
netlify login

# 3. Build & Deploy to production
npm run build
netlify deploy --prod --dir=dist --functions=netlify/functions
```

---

## 🔐 Environment Variables on Netlify

In your Netlify Site settings under **Site configuration > Environment variables**, add the following variables:

| Variable Name | Description | Required? | Example |
| :--- | :--- | :--- | :--- |
| `NODE_VERSION` | Node.js version | Recommended | `20` |
| `TELEGRAM_BOT_TOKEN` | Bot token from [@BotFather](https://t.me/botfather) | Optional | `7123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ` |
| `TELEGRAM_CHAT_ID` | Your Telegram Chat or Channel ID | Optional | `-1001234567890` or `987654321` |

> ℹ️ *Note: If Telegram credentials are not set, the portal will still work seamlessly and provide citizens with printable acknowledgment slips and the APK download.*

---

## 📁 Key Deployment Files

- `netlify.toml` — Netlify build, routing redirects, headers, and serverless functions configuration.
- `public/_redirects` — SPA routing rules and API serverless function endpoints.
- `netlify/functions/submit-scheme.ts` — Serverless API handler for `/api/submit-scheme` with Telegram notifications.
- `netlify/functions/health.ts` — Health check endpoint for `/api/health`.
- `.env.example` — Template for local development and cloud deployment environment variables.
