# Quick Start: Using ngrok with Your Backend

## 1. Install ngrok

```bash
brew install ngrok
```

## 2. Start Your Backend

```bash
npm run start:dev
```

Your server runs on `http://localhost:3000`

## 3. Start ngrok (in a new terminal)

```bash
ngrok http 3000
```

## 4. Copy the ngrok URL

Look for the "Forwarding" line in the ngrok output:

```
Forwarding    https://abc123def456.ngrok.io -> http://localhost:3000
              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
              Copy this URL
```

## 5. Update Your .env

```bash
APP_URL=https://abc123def456.ngrok.io
```

## 6. Restart Your Backend

```bash
# Stop the server (Ctrl+C) and restart
npm run start:dev
```

## ✅ Done!

Your QR codes will now use the ngrok URL and work on any device!

---

**Important Notes:**
- Keep the ngrok terminal window open while testing
- The URL changes each time you restart ngrok (free tier)
- View requests at: http://127.0.0.1:4040

**Optional: Get a Free Account**
- Sign up at [ngrok.com](https://ngrok.com/signup) for longer sessions
- Get your authtoken and run: `ngrok config add-authtoken YOUR_TOKEN`

For detailed instructions, see [ngrok-setup.md](./ngrok-setup.md)
