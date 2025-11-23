# ngrok Setup Guide

This guide will help you set up ngrok to create a public URL for testing QR codes and accessing your local backend from external devices.

## What is ngrok?

ngrok creates a secure tunnel from a public URL to your localhost, allowing you to:
- Test QR codes on mobile devices
- Share your local development server with others
- Test webhooks and external integrations
- Access your backend from anywhere

## Installation

### Option 1: Using Homebrew (Recommended for Mac)

```bash
brew install ngrok
```

### Option 2: Using npm

```bash
npm install -g ngrok
```

### Option 3: Download Binary

1. Visit [ngrok.com/download](https://ngrok.com/download)
2. Download the appropriate version for your OS
3. Unzip and move to your PATH

## Setup Steps

### 1. Sign Up for ngrok (Optional but Recommended)

While ngrok works without an account, signing up gives you:
- Longer session times
- More concurrent tunnels
- Custom subdomains

1. Visit [ngrok.com/signup](https://ngrok.com/signup)
2. Get your authtoken from the dashboard
3. Configure it:

```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

### 2. Start Your Backend Server

```bash
# In your project directory
npm run start:dev
```

Your server should be running on `http://localhost:3000`

### 3. Start ngrok Tunnel

Open a **new terminal window** and run:

```bash
ngrok http 3000
```

You'll see output like:

```
ngrok                                                                    

Session Status                online
Account                       your-email@example.com
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://abc123def456.ngrok.io -> http://localhost:3000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

### 4. Update Your .env File

Copy the **Forwarding URL** (e.g., `https://abc123def456.ngrok.io`) and update your `.env`:

```bash
APP_URL=https://abc123def456.ngrok.io
```

**Important**: Restart your backend server after changing `.env`:

```bash
# Stop the server (Ctrl+C) and restart
npm run start:dev
```

### 5. Test Your QR Code

Now when you generate a QR code for a job manifest, it will use the ngrok URL:

```
https://abc123def456.ngrok.io/api/manifest/MANI-J-2025-1234-1732367808000
```

You can scan this QR code with your phone and it will work!

## ngrok Web Interface

ngrok provides a local web interface at `http://127.0.0.1:4040` where you can:
- See all HTTP requests in real-time
- Inspect request/response details
- Replay requests
- View connection statistics

## Tips & Best Practices

### Keep ngrok Running

Keep the ngrok terminal window open while testing. If you close it, the tunnel stops and the URL becomes invalid.

### URL Changes on Restart

**Free tier**: The ngrok URL changes every time you restart ngrok. You'll need to update your `.env` each time.

**Paid tier**: You can use custom subdomains that don't change:

```bash
ngrok http 3000 --subdomain=myapp
# URL will always be: https://myapp.ngrok.io
```

### Use Different Ports

If your app runs on a different port:

```bash
ngrok http 8080  # or whatever port you're using
```

### Multiple Tunnels

To run multiple tunnels simultaneously, use the ngrok config file:

```yaml
# ~/.ngrok2/ngrok.yml
tunnels:
  backend:
    proto: http
    addr: 3000
  frontend:
    proto: http
    addr: 5173
```

Then start all tunnels:

```bash
ngrok start --all
```

## Troubleshooting

### "command not found: ngrok"

- Make sure ngrok is installed: `brew install ngrok`
- Check if it's in your PATH: `which ngrok`

### "ERR_NGROK_108"

Your authtoken is invalid or missing. Run:

```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

### "tunnel session failed"

- Check your internet connection
- Verify port 3000 is not already in use
- Make sure your backend is running

### QR Code Still Uses localhost

- Verify you updated `.env` with the ngrok URL
- Restart your backend server after changing `.env`
- Check that `APP_URL` is being read correctly in your logs

### CORS Issues

If you get CORS errors, make sure your NestJS app allows the ngrok origin. Check your CORS configuration in `main.ts`.

## Alternative: Using ngrok in npm Scripts

You can add ngrok to your `package.json` scripts for easier use:

```json
{
  "scripts": {
    "dev": "nest start --watch",
    "tunnel": "ngrok http 3000",
    "dev:tunnel": "concurrently \"npm run dev\" \"npm run tunnel\""
  }
}
```

Then install concurrently:

```bash
npm install -D concurrently
```

And run both together:

```bash
npm run dev:tunnel
```

## Security Considerations

- ngrok URLs are public - anyone with the URL can access your local server
- Don't share ngrok URLs publicly or commit them to git
- Use authentication on your endpoints
- Consider using ngrok's IP restrictions (paid feature)
- Don't use ngrok for production - it's for development/testing only

## Next Steps

Once you're ready for production:
1. Deploy your backend to a cloud platform (Railway, Render, AWS, etc.)
2. Get a permanent domain name
3. Update `APP_URL` in your production environment variables
4. Set up proper SSL certificates

---

**Need Help?**
- ngrok Documentation: https://ngrok.com/docs
- ngrok Community: https://ngrok.com/slack
