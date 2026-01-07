# Public Deployment Guide

## 🌐 Deploy Your Workout App to the Internet

This guide will help you deploy your app so you can access it from anywhere.

---

## Prerequisites

- [ ] GitHub account
- [ ] Vercel account (free)
- [ ] Neon account (free PostgreSQL)

---

## Step-by-Step: Vercel + Neon Deployment

### Part 1: Prepare the Code

#### 1. Add Authentication (NextAuth.js)

```bash
npm install next-auth @auth/prisma-adapter bcryptjs
npm install -D @types/bcryptjs
```

#### 2. Update Database Schema

Edit `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // Changed from sqlite
  url      = env("DATABASE_URL")
}

// Add User model for authentication
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String
  name          String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Link exercises and templates to user
  exercises     Exercise[]
  templates     WorkoutTemplate[]
  sessions      WorkoutSession[]
}

// Update existing models to include userId
model Exercise {
  id          String   @id @default(cuid())
  userId      String   // Add this
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  // ... rest of fields
}

model WorkoutTemplate {
  id          String   @id @default(cuid())
  userId      String   // Add this
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  // ... rest of fields
}

model WorkoutSession {
  id          String   @id @default(cuid())
  userId      String   // Add this
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  // ... rest of fields
}
```

#### 3. Add Authentication API Routes

Create `app/api/auth/[...nextauth]/route.ts`:

```typescript
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        if (!user || !user.password) {
          return null;
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);

        if (!isValid) {
          return null;
        }

        return user;
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
```

#### 4. Add Login/Signup Pages

Create `app/login/page.tsx` and `app/signup/page.tsx`

---

### Part 2: Set Up PostgreSQL Database

#### 1. Create Neon Account

1. Go to https://neon.tech
2. Sign up (free)
3. Create new project
4. Copy the connection string

#### 2. Test Database Locally

```bash
# Create .env file
echo "DATABASE_URL=your_neon_connection_string" > .env

# Push schema to database
npx prisma db push

# Generate Prisma Client
npx prisma generate
```

---

### Part 3: Deploy to Vercel

#### 1. Push Code to GitHub

```bash
# Initialize git (if not already)
git init

# Create GitHub repo and push
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/workout-app.git
git push -u origin main
```

#### 2. Deploy to Vercel

1. Go to https://vercel.com
2. Click "Import Project"
3. Connect to GitHub
4. Select your workout-app repo
5. Add environment variables:
   - `DATABASE_URL` = Your Neon connection string
   - `NEXTAUTH_SECRET` = Generate with: `openssl rand -base64 32`
6. Click "Deploy"

#### 3. Access Your App

Your app will be live at: `https://your-app-name.vercel.app`

---

## Cost Breakdown

### Free Tier (Recommended for Personal Use)

- **Vercel**: FREE (100GB bandwidth, unlimited requests)
- **Neon**: FREE (500MB storage, 1 database)
- **Total**: $0/month

### Paid Tier (For Heavy Use)

- **Vercel Pro**: $20/month
- **Neon Scale**: $19/month
- **Total**: $39/month

---

## Alternative: Railway (Easier but Paid)

### Quick Deploy with Railway

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Railway**
   - Go to https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Railway auto-detects Next.js + Prisma
   - Adds PostgreSQL automatically

3. **Set Environment Variables**
   - Railway auto-sets DATABASE_URL
   - Add: `NEXTAUTH_SECRET`

4. **Done!**
   - App deployed at: `your-app.railway.app`

**Cost**: $5-10/month (no free tier anymore)

---

## Security Checklist

Before going public:

- [ ] Add user authentication
- [ ] Set up NEXTAUTH_SECRET
- [ ] Use environment variables for secrets
- [ ] Add rate limiting to API routes
- [ ] Enable CORS protection
- [ ] Add input validation
- [ ] Set up SSL (automatic with Vercel/Railway)

---

## Database Migration Script

To migrate from SQLite to PostgreSQL:

```bash
# 1. Export data from SQLite
sqlite3 prisma/dev.db .dump > backup.sql

# 2. Update schema.prisma to PostgreSQL

# 3. Push new schema
npx prisma db push

# 4. Manually import critical data or start fresh
```

---

## Troubleshooting

### Build Fails on Vercel

**Issue**: Prisma client not generated

**Fix**: Add to `package.json`:
```json
{
  "scripts": {
    "postinstall": "prisma generate"
  }
}
```

### Database Connection Issues

**Issue**: Can't connect to Neon

**Fix**:
1. Check connection string has `?sslmode=require`
2. Verify IP allowlist in Neon settings

### Authentication Errors

**Issue**: NextAuth session errors

**Fix**: Set `NEXTAUTH_URL=https://your-app.vercel.app`

---

## Maintenance

### Backup Database

```bash
# Export from Neon
pg_dump $DATABASE_URL > backup.sql

# Or use Neon's built-in backups (automatic)
```

### Update Dependencies

```bash
npm update
git push  # Auto-deploys to Vercel
```

---

## Summary

**Easiest Path:**
1. Add authentication (2-3 hours)
2. Switch to PostgreSQL (30 mins)
3. Deploy to Vercel + Neon (15 mins)
4. **Total**: Half a day of work

**Result**:
- Public URL accessible anywhere
- Free hosting
- Secure multi-user support
- Automatic deployments
