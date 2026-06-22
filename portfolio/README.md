# Portfolio Website

A premium full-stack personal portfolio website built with **Next.js 14 (App Router)**, **MongoDB**, and **Tailwind CSS**. Designed for a Computer Engineering student showcasing hardware, robotics, embedded systems, and 3D printing projects.

## ✨ Features

- **Premium Dark Theme** — Navy/gold/teal/purple palette with glass morphism cards
- **Smooth Animations** — Framer Motion scroll-triggered fade-ins, typewriter effect, parallax
- **Dynamic Content** — All portfolio data loaded from the backend (MongoDB)
- **Admin Dashboard** — Full CRUD management at `/admin` with JWT authentication
- **Blog** — Markdown blog posts with SEO metadata
- **Dynamic Resume** — Auto-generated PDF resume from profile data
- **Contact Form** — With validation, spam protection, and email notifications
- **SEO Optimized** — Sitemap, robots.txt, Open Graph tags, JSON-LD ready
- **Analytics** — Plausible (privacy-friendly) + Vercel Analytics
- **Responsive** — Mobile-first, tested at 375px → 1920px
- **Skeleton Screens** — No loading spinners, smooth skeleton placeholders

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + Custom Design System |
| **Database** | MongoDB + Mongoose |
| **Auth** | NextAuth.js v5 (Credentials + JWT) |
| **Animations** | Framer Motion |
| **Forms** | React Hook Form + Zod |
| **Email** | Resend |
| **Analytics** | Plausible + Vercel Analytics |
| **Resume** | @react-pdf/renderer (dynamic generation) |
| **Icons** | React Icons (Font Awesome) |

## 📁 Project Structure

```
portfolio/
├── app/                          # Next.js App Router pages
│   ├── api/                      # REST API routes
│   │   ├── auth/[...nextauth]/   # NextAuth.js handler
│   │   ├── projects/             # Projects CRUD
│   │   ├── experience/           # Experience CRUD
│   │   ├── about/                # About profile
│   │   ├── contact/              # Contact form + messages
│   │   ├── blog/                 # Blog posts CRUD
│   │   └── resume/               # PDF resume generation
│   ├── admin/                    # Admin dashboard pages
│   │   ├── login/                # Admin login
│   │   ├── projects/             # Manage projects
│   │   ├── experience/           # Manage experience
│   │   ├── about/                # Edit profile
│   │   ├── blog/                 # Manage blog posts
│   │   └── messages/             # View contact submissions
│   ├── blog/                     # Public blog pages
│   ├── globals.css               # Global styles + Tailwind
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   ├── sitemap.ts                # Dynamic sitemap
│   └── robots.ts                 # Robots config
├── components/                   # React components
│   ├── ui/                       # Reusable primitives
│   ├── layout/                   # Header, Footer
│   ├── sections/                 # Hero, About, Projects, etc.
│   ├── admin/                    # Admin form components
│   ├── providers/                # NextAuth SessionProvider
│   └── analytics/               # Plausible analytics
├── lib/                          # Utilities
│   ├── mongodb.ts                # MongoDB connection
│   ├── auth.ts                   # NextAuth config
│   ├── api.ts                    # API fetch wrapper
│   ├── constants.ts              # Placeholder data
│   ├── analytics.ts              # Event tracking
│   └── utils.ts                  # Helpers (cn, dates, etc.)
├── models/                       # Mongoose models
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript interfaces
├── public/                       # Static assets
├── scripts/                      # Database seed script
└── middleware.ts                 # Auth middleware
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (Atlas free tier or local)
- Git

### 1. Clone and install

```bash
git clone <repo-url> portfolio
cd portfolio
npm install --legacy-peer-deps
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=admin@yourportfolio.com
ADMIN_PASSWORD=<choose a strong password>
```

### 3. Seed the database

```bash
npm run db:seed
```

This creates:
- An admin user (email/password from `.env.local`)
- 4 sample projects
- 2 experience entries
- 2 blog posts
- About/profile section with placeholder data

### 4. Start developing

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the portfolio.
Visit [http://localhost:3000/admin/login](http://localhost:3000/admin/login) for the admin panel.

## 🧪 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript check |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:seed:force` | Clear and re-seed database |

## 🔧 Updating Content

### Via Admin Dashboard (recommended)

1. Go to `/admin/login`
2. Sign in with your admin credentials
3. Use the sidebar to navigate:
   - **Projects** — Add, edit, delete projects (drag to reorder)
   - **Experience** — Manage work history
   - **About** — Update bio, skills, interests, social links
   - **Blog** — Write and publish blog posts
   - **Messages** — View contact form submissions

### Via Database (advanced)

All content is stored in MongoDB. You can connect directly and update collections:
- `projects` — Portfolio projects
- `experiences` — Work experience entries
- `abouts` — Profile information (single document)
- `contactmessages` — Contact form submissions
- `blogposts` — Blog articles
- `users` — Admin accounts

## 🎨 Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#0F172A` | Backgrounds, cards |
| `accent-gold` | `#D4AF37` | CTAs, featured badges, hover states |
| `accent-teal` | `#00D9FF` | Tech elements, links, tech badges |
| `accent-purple` | `#9333EA` | Tags, highlights, blog badges |
| `background` | `#0A0E27` | Page background |

### Typography

- **Headings:** Playfair Display (serif, 36-80px)
- **Body:** Outfit (sans-serif, 16-18px)
- **Code:** JetBrains Mono

### Effects

- **Glass morphism:** `backdrop-blur-xl` with semi-transparent backgrounds
- **Gradients:** Gold → teal → purple for accent text
- **Animations:** Fade-in-up, stagger children, hover scale

## 📄 License

MIT
