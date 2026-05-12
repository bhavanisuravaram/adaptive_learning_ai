# EduPath AI — Adaptive Learning Platform
### Complete Setup Guide

---

## What You Need (Prerequisites)

| Tool | Required | How to Check |
|------|----------|--------------|
| Node.js (v16+) | ✅ Yes | Run: `node --version` |
| Internet Connection | ✅ Yes | For Google Fonts + AI calls |
| Anthropic API Key | ✅ Yes | Get from console.anthropic.com |

---

## STEP-BY-STEP SETUP

### Step 1 — Install Node.js (if not installed)

**Windows:**
1. Go to https://nodejs.org
2. Download the "LTS" version (green button)
3. Run the installer (.msi file), click Next → Next → Install
4. Restart your computer

**Mac:**
```bash
# If you have Homebrew:
brew install node

# OR download from https://nodejs.org (pkg installer)
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install nodejs npm -y
```

Verify installation:
```bash
node --version     # Should show v16.x.x or higher
```

---

### Step 2 — Get Your Anthropic API Key

1. Go to **https://console.anthropic.com**
2. Sign up or log in
3. Click **"API Keys"** in the left sidebar
4. Click **"Create Key"**
5. Copy the key (starts with `sk-ant-...`)
6. **Important:** You need credits — add a small amount ($5) at console.anthropic.com/settings/billing

---

### Step 3 — Set Up the Project

**Open your terminal / command prompt:**

- **Windows:** Press `Win + R`, type `cmd`, press Enter
- **Mac:** Press `Cmd + Space`, type `Terminal`, press Enter
- **Linux:** Press `Ctrl + Alt + T`

**Navigate to the project folder:**
```bash
# Windows example:
cd C:\Users\YourName\Downloads\edupath-ai

# Mac/Linux example:
cd ~/Downloads/edupath-ai
```

---

### Step 4 — Add Your API Key

Open the `.env` file in any text editor (Notepad, VS Code, etc.):

```
ANTHROPIC_API_KEY=your-api-key-here
```

Replace `your-api-key-here` with your actual key:

```
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxxxxxxxxxx
```

Save the file.

> ⚠️ **Never share your .env file or commit it to GitHub!**

---

### Step 5 — Start the Server

In your terminal, inside the `edupath-ai` folder, run:

```bash
node server.js
```

You should see:
```
╔══════════════════════════════════════════════╗
║      EduPath AI — Server Running             ║
╠══════════════════════════════════════════════╣
║  Local:   http://localhost:3000               ║
║                                              ║
║  Press Ctrl+C to stop the server            ║
╚══════════════════════════════════════════════╝
```

---

### Step 6 — Open the App

Open your browser and go to:

```
http://localhost:3000
```

That's it! The app is running. 🎉

---

## Project Structure

```
edupath-ai/
├── server.js          ← Backend server (Node.js)
├── package.json       ← Project config
├── .env               ← Your API key (keep private!)
├── README.md          ← This file
└── public/
    └── index.html     ← The full frontend app
```

---

## Troubleshooting

### "node is not recognized" (Windows)
→ Restart your computer after installing Node.js

### "EADDRINUSE: port 3000 already in use"
→ Change PORT in `.env` to `3001` or kill the process:
```bash
# Mac/Linux:
kill -9 $(lsof -ti:3000)

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### "API key invalid" error in the app
→ Double-check your `.env` file — no spaces around the `=` sign
→ Make sure the key starts with `sk-ant-`

### App loads but AI buttons don't work
→ Make sure the server is running (`node server.js` in terminal)
→ Check terminal for error messages

### "Cannot find module" error
→ Make sure you're in the correct folder: `cd edupath-ai`

---

## Stopping the Server

Press `Ctrl + C` in the terminal.

---

## Running Again Later

Every time you want to use the app:
1. Open terminal
2. `cd path/to/edupath-ai`
3. `node server.js`
4. Open `http://localhost:3000`
