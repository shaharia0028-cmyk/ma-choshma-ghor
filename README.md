# 🕶️ Ma Choshma Ghor — Premium Eyewear E-Commerce

A full-stack production-ready eyewear e-commerce platform for the Bangladesh market.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Express.js · Prisma · PostgreSQL · SSLCommerz · bKash · Nagad

---

## 📁 Project Structure

```
ma-choshma-ghor/
├── frontend/          # Next.js 14 App Router
├── backend/           # Express.js REST API
├── docker-compose.yml # Local dev environment
├── nginx.conf         # Production reverse proxy
└── vercel.json        # Frontend deployment config
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ **or** Docker

---

### Option A — Docker (recommended)

```bash
# 1. Copy and fill backend env
cp backend/.env.example backend/.env

# 2. Start all services
docker compose up -d

# Frontend runs separately on dev:
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Frontend → http://localhost:3000  
Backend API → http://localhost:4000  
pgAdmin → http://localhost:5050

---

### Option B — Manual

```bash
# 1. PostgreSQL must be running locally

# 2. Backend setup
cd backend
cp .env.example .env       # Fill in all values
npm install
npx prisma migrate dev --name init
npx ts-node prisma/seed.ts
npm run dev                # API on :4000

# 3. Frontend setup (new terminal)
cd frontend
cp .env.example .env.local
npm install
npm run dev                # App on :3000
```

---

## 🌐 Production Deployment

### Frontend (Vercel)

```bash
cd frontend
npm run build        # Verify build passes locally first

# In Vercel dashboard:
# - Root directory: frontend
# - Framework preset: Next.js
# - Environment variables:
#     NEXT_PUBLIC_API_URL=https://api.machoshmaghor.com/api/v1
#     NEXT_PUBLIC_SITE_URL=https://machoshmaghor.com
```

### Backend (VPS / Docker)

```bash
# On your VPS:
git clone <repo>
cd ma-choshma-ghor/backend
cp .env.example .env    # Fill in production values

docker build -t mcg-backend .
docker run -d \
  --name mcg-backend \
  --restart unless-stopped \
  -p 4000:4000 \
  --env-file .env \
  mcg-backend

# Run migrations
docker exec mcg-backend npx prisma migrate deploy

# Configure Nginx
sudo cp ../nginx.conf /etc/nginx/sites-available/mcg-api
sudo ln -s /etc/nginx/sites-available/mcg-api /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# SSL via Certbot
sudo certbot --nginx -d api.machoshmaghor.com
```

---

## 💳 Payment Gateway Setup

### SSLCommerz
1. Register at https://merchant.sslcommerz.com
2. Get Store ID and Store Password
3. Set `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASS`, `SSLCOMMERZ_IS_LIVE=true`

### bKash
1. Register at https://developer.bka.sh
2. Get App Key, App Secret, Username, Password
3. Set all `BKASH_*` environment variables

### Nagad
1. Contact Nagad merchant support for API credentials
2. Add RSA key signing to `paymentController.ts` per Nagad API spec
3. Set `NAGAD_MERCHANT_ID`, `NAGAD_MERCHANT_KEY`

---

## 🔑 Default Admin Account (seed)

| Field | Value |
|-------|-------|
| Email | admin@machoshmaghor.com |
| Password | Admin@123 |

**Change immediately after first login.**

---

## 🗺️ API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/auth/me` | Current user |
| GET | `/api/v1/products` | List products (filter/sort/paginate) |
| GET | `/api/v1/products/search?q=` | Search |
| GET | `/api/v1/products/:slug` | Product detail |
| GET | `/api/v1/cart` | Get cart |
| POST | `/api/v1/cart` | Add/update cart item |
| POST | `/api/v1/orders` | Place order |
| GET | `/api/v1/orders` | My orders |
| POST | `/api/v1/payments/sslcommerz/init` | Initiate SSLCommerz |
| POST | `/api/v1/payments/bkash/init` | Initiate bKash |
| POST | `/api/v1/coupons/validate` | Validate coupon |
| GET | `/api/v1/admin/stats` | Admin dashboard stats |

---

## 🧪 Test Coupons

| Code | Discount |
|------|----------|
| `FIRST200` | ৳200 flat off (min order ৳1000) |
| `SUMMER10` | 10% off (min order ৳2000) |

---

## 📋 Environment Variables Checklist

### Backend
- [ ] `DATABASE_URL`
- [ ] `JWT_SECRET` (min 64 chars, random)
- [ ] `JWT_REFRESH_SECRET`
- [ ] `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`
- [ ] `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASS`
- [ ] `BKASH_APP_KEY`, `BKASH_APP_SECRET`, `BKASH_USERNAME`, `BKASH_PASSWORD`
- [ ] `NAGAD_MERCHANT_ID`, `NAGAD_MERCHANT_KEY`
- [ ] `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

### Frontend
- [ ] `NEXT_PUBLIC_API_URL`
- [ ] `NEXT_PUBLIC_SITE_URL`

---

## 📞 Support

**Email:** support@machoshmaghor.com  
**Phone:** +880 1700-000000
