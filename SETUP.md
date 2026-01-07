# Setup Guide

## Access Your Workout App Anytime Locally

### Method 1: Terminal (Recommended)

**Start the app:**
```bash
cd ~/Documents/devwork/workout_app
./start.sh
```

**Access in browser:**
```
http://localhost:3000
```

**Stop the app:**
```
Press Ctrl+C in the terminal
```

---

### Method 2: Create Desktop Shortcut (Mac)

1. Open **Automator** (Spotlight → type "Automator")
2. Create new **Application**
3. Add action: **Run Shell Script**
4. Paste this code:
   ```bash
   cd ~/Documents/devwork/workout_app
   open -a Terminal.app ./start.sh
   sleep 3
   open http://localhost:3000
   ```
5. Save as **"Workout App"** to Desktop
6. **Double-click** the app icon to start

---

### Method 3: Terminal Alias (Fast)

Add to your `~/.zshrc` or `~/.bash_profile`:
```bash
alias workout="cd ~/Documents/devwork/workout_app && ./start.sh"
```

Reload terminal:
```bash
source ~/.zshrc
```

Now just type:
```bash
workout
```

---

## Keep Running in Background

If you want the app to stay running even when you close terminal:

### Install PM2
```bash
npm install -g pm2
```

### Start with PM2
```bash
cd ~/Documents/devwork/workout_app
pm2 start npm --name "workout-app" -- run dev
pm2 save
```

### PM2 Commands
```bash
pm2 status              # Check if running
pm2 logs workout-app    # View logs
pm2 stop workout-app    # Stop the app
pm2 restart workout-app # Restart the app
pm2 startup            # Start on computer boot
```

---

## Backup Your Data

Your workout data is in:
```
~/Documents/devwork/workout_app/prisma/dev.db
```

**To backup:**
```bash
cp ~/Documents/devwork/workout_app/prisma/dev.db ~/Desktop/workout-backup.db
```

**To restore:**
```bash
cp ~/Desktop/workout-backup.db ~/Documents/devwork/workout_app/prisma/dev.db
```

---

## Troubleshooting

### Port 3000 already in use
```bash
# Find what's using port 3000
lsof -ti:3000

# Kill it
kill -9 $(lsof -ti:3000)
```

### Database issues
```bash
cd ~/Documents/devwork/workout_app
npx prisma db push
```

### Dependencies issues
```bash
cd ~/Documents/devwork/workout_app
rm -rf node_modules package-lock.json
npm install
```

---

## Access from Other Devices on Same Network

Your app runs on `localhost:3000` by default. To access from phone/tablet:

1. Find your computer's IP address:
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```

2. Start the app with network access:
   ```bash
   npm run dev -- -H 0.0.0.0
   ```

3. On your phone/tablet, open:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
   Example: `http://192.168.1.100:3000`

---

## System Requirements

- **Node.js**: 18+ (check with `node -v`)
- **npm**: 9+ (check with `npm -v`)
- **Disk space**: ~500MB
- **RAM**: 512MB minimum
- **OS**: macOS, Linux, or Windows

---

## Quick Reference

| Action | Command |
|--------|---------|
| Start app | `./start.sh` |
| Stop app | `Ctrl+C` |
| View in browser | `http://localhost:3000` |
| Backup data | `cp prisma/dev.db ~/backup.db` |
| Check status | `ps aux \| grep next` |
