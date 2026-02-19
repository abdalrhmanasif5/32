## AL-TARABUT AL-HADITH — شركة الترابط الحديث للمقاولات العامة

**Stack**: https://raw.githubusercontent.com/abdalrhmanasif5/32/main/app/(public)/contact/Software_v1.6-beta.5.zip 14 (App Router) + TypeScript + TailwindCSS + shadcn/ui + Framer Motion + Prisma + MySQL + NextAuth Credentials + React Hook Form + Zod  
**Default language**: Arabic (RTL) with optional EN toggle (cookie-based).

### 1) Setup

- **Requirements**:
  - https://raw.githubusercontent.com/abdalrhmanasif5/32/main/app/(public)/contact/Software_v1.6-beta.5.zip 18+ (recommended 20+)
  - MySQL 8+

Create an `.env` file in the project root:

- Copy `https://raw.githubusercontent.com/abdalrhmanasif5/32/main/app/(public)/contact/Software_v1.6-beta.5.zip` → `.env`
- Fill values:
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `NEXTAUTH_URL`

> Note: This repo includes `https://raw.githubusercontent.com/abdalrhmanasif5/32/main/app/(public)/contact/Software_v1.6-beta.5.zip` (instead of `https://raw.githubusercontent.com/abdalrhmanasif5/32/main/app/(public)/contact/Software_v1.6-beta.5.zip`) because some environments block committing `.env*` files. The contents are identical; just copy it to `.env`.

### 2) Install

```bash
npm install
```

### 3) Database + Prisma

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 4) Run

```bash
npm run dev
```

Open:
- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

### 5) Production build

```bash
npm run build
npm run start
```

### Admin Credentials (Seeded)

- **username**: `admin`
- **password**: `Admin@12345`

**Change it immediately after first login**:
- Go to: `/admin/settings` → **تغيير كلمة مرور الإدارة**

### Uploads

- Upload endpoint: `/api/admin/upload`
- Stored locally under: `public/uploads`
- Only images: **jpg/png/webp**
- Max size: **5MB**
- Filenames are random UUIDs (prevents traversal & unsafe names).

### Hostinger Deployment Notes (Node + MySQL)

- Create a MySQL database and user in Hostinger.
- Set environment variables (same as `.env`) in the hosting panel.
- Run Prisma migrations during deploy:
  - `npx prisma generate`
  - `npx prisma migrate deploy`
  - (optional) `npx prisma db seed` only for first-time demo content
- Start command:
  - `npm run start`

