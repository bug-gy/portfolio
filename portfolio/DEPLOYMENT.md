# Deployment Guide

## 🚀 Deploying to Production

### Option 1: Vercel (Frontend + API) + MongoDB Atlas (Database)

This is the recommended approach — free tier of both services is sufficient.

#### Step 1: MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster (M0 Sandbox — 512MB storage)
3. Under **Network Access**, add `0.0.0.0/0` (allow all) or Vercel's IP ranges
4. Under **Database Access**, create a database user with read/write permissions
5. Click **Connect** → **Connect your application** → Copy the connection string
6. Replace `<password>` with your database user's password

#### Step 2: Vercel

1. Push your code to a GitHub repository
2. Go to [Vercel](https://vercel.com) and import the repository
3. Configure the following environment variables:

| Variable | Value |
|----------|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` output |
| `NEXTAUTH_URL` | Your Vercel deployment URL (e.g., `https://portfolio.vercel.app`) |
| `ADMIN_EMAIL` | `admin@yourdomain.com` |
| `ADMIN_PASSWORD` | Strong password (will be hashed at first seed) |
| `RESEND_API_KEY` | From [Resend](https://resend.com) (free: 100 emails/day) |
| `EMAIL_FROM` | `Portfolio <noreply@yourdomain.com>` |
| `CONTACT_EMAIL` | Your personal email for contact notifications |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Your domain for analytics |
| `NEXT_PUBLIC_SITE_URL` | Your deployment URL |

4. Deploy! Vercel will auto-detect Next.js.

#### Step 3: Seed the database

After deployment, run the seed script:

```bash
# Install the Vercel CLI
npm i -g vercel

# Link to your project
vercel link

# Run the seed script on the production environment
vercel run db:seed --prod
```

Or, seed locally against your production MongoDB:

```bash
MONGODB_URI="your-atlas-uri" npm run db:seed
```

### Option 2: Docker (Self-hosted)

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build and run
docker build -t portfolio .
docker run -p 3000:3000 \
  -e MONGODB_URI=mongodb+srv://... \
  -e NEXTAUTH_SECRET=... \
  portfolio
```

## 🗺️ Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Browser   │────▶│   Vercel     │────▶│  MongoDB    │
│ (Next.js)   │     │ (API Routes) │     │   Atlas     │
└─────────────┘     └──────────────┘     └─────────────┘
                           │
                    ┌──────┴──────┐
                    │   Resend    │
                    │  (Emails)   │
                    └─────────────┘
```

## 🔐 Setting Up Admin Account

### First-time setup

After seeding, you can log in at `/admin/login` with:
- **Email:** The value of `ADMIN_EMAIL` from your environment
- **Password:** The value of `ADMIN_PASSWORD` from your environment

### Change password

1. SSH into your MongoDB Atlas cluster (or use Compass)
2. Find the `users` collection
3. Update the `passwordHash` field with a new bcrypt hash
   - Generate: `node -e "require('bcryptjs').hash('newpassword', 12).then(console.log)"`

## 📊 Analytics

### Plausible (Self-hosted or Cloud)

1. Sign up at [Plausible](https://plausible.io)
2. Add your domain
3. Copy the Plausible script URL to:
   ```
   NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com
   NEXT_PUBLIC_PLAUSIBLE_API_HOST=https://plausible.io
   ```

### Vercel Analytics

Enabled automatically when deployed on Vercel. No configuration needed.

## ❗ Troubleshooting

### Build fails with MongoDB connection error

During build, Next.js may try to connect to MongoDB. Ensure `MONGODB_URI` is set as a build-time environment variable in Vercel.

### Admin login returns "Invalid email or password"

1. Ensure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local` match what was used during seeding
2. Re-run: `npm run db:seed -- --force`
3. Check MongoDB Atlas network access (IP whitelist)

### Contact form emails not sending

1. Verify `RESEND_API_KEY` is correct
2. Check Resend dashboard for delivery status
3. Verify sender domain is verified in Resend

## 📦 Production Checklist

- [ ] MongoDB Atlas cluster created and accessible
- [ ] Environment variables configured in Vercel
- [ ] Domain connected (custom domain in Vercel)
- [ ] SSL/HTTPS enabled (auto with Vercel)
- [ ] Database seeded with initial data
- [ ] Admin account tested
- [ ] Contact form sends email
- [ ] Analytics verified
- [ ] Sitemap submitted to Google Search Console
- [ ] Lighthouse scores checked (target: 90+ Performance, 95+ Accessibility)
- [ ] Image optimization verified
