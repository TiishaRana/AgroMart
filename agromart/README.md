# 🌾 AgroMart — Farm Fresh, Direct to You

A full-stack marketplace connecting farmers directly with consumers for crop and equipment trading. Built with React, Node.js, MongoDB, JWT auth, and real-time chat via Socket.IO.

---

## 📁 Project Structure

```
agromart/
├── client/          # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── home/       # HeroSection, TrustSection, HowItWorks, FeaturedListings, Testimonials
│   │   │   ├── layout/     # Navbar, Footer
│   │   │   └── ui/         # ProductCard, StarRating, Pagination, DashboardSidebar
│   │   ├── context/        # AuthContext, CartContext, SocketContext
│   │   ├── pages/
│   │   │   ├── farmer/     # Dashboard, Listings, AddProduct, EditProduct, Orders, Analytics
│   │   │   ├── buyer/      # Dashboard, Cart, Checkout, OrderHistory, OrderDetail
│   │   │   ├── admin/      # Dashboard, Users, Products, Orders
│   │   │   └── ...         # Home, Marketplace, ProductDetail, Login, Register, Chat, etc.
│   │   └── services/       # Axios API service layer
│   └── public/
├── server/          # Node.js + Express backend
│   ├── config/      # MongoDB connection, Cloudinary setup
│   ├── controllers/ # auth, product, order, user, review, message, cart, admin
│   ├── middleware/  # JWT auth, role-based access
│   ├── models/      # User, Product, Order, Review, Message, Cart
│   ├── routes/      # All API routes
│   ├── socket/      # Socket.IO real-time chat handler
│   └── utils/       # Token generator, seed script
└── package.json     # Root scripts
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository

```bash
git clone https://github.com/yourname/agromart.git
cd agromart
```

### 2. Install dependencies

```bash
# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

Or from the root:
```bash
npm run install:all
```

### 3. Configure environment variables

**Server** — copy and edit `server/.env`:
```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agromart
JWT_SECRET=your_very_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000

# Optional: Cloudinary (leave blank to use local /uploads storage)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

**Client** — `client/.env` is pre-configured for local dev:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### 4. Seed the database (optional but recommended)

```bash
cd server && npm run seed
```

This creates sample farmers, buyers, products, and reviews. Test credentials:

| Role   | Email                    | Password   |
|--------|--------------------------|------------|
| Admin  | admin@agromart.com       | admin123   |
| Farmer | rajesh@agromart.com      | farmer123  |
| Farmer | priya@agromart.com       | farmer123  |
| Buyer  | anita@example.com        | buyer123   |
| Buyer  | vikram@example.com       | buyer123   |

### 5. Run the development servers

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd agromart/server
npm run dev
# Server starts on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd agromart/client
npm run dev
# App opens on http://localhost:3000
```

---

## 🔑 Environment Variables Reference

### Server (`server/.env`)

| Variable                | Description                                 | Required |
|-------------------------|---------------------------------------------|----------|
| `PORT`                  | Server port (default: 5000)                 | Yes      |
| `MONGO_URI`             | MongoDB connection string                   | Yes      |
| `JWT_SECRET`            | Secret for signing JWT tokens               | Yes      |
| `JWT_EXPIRE`            | Token expiry duration (e.g. `7d`)           | Yes      |
| `CLIENT_URL`            | Frontend URL for CORS (e.g. localhost:3000) | Yes      |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name                       | No       |
| `CLOUDINARY_API_KEY`    | Cloudinary API key                          | No       |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret                       | No       |
| `RAZORPAY_KEY_ID`       | Razorpay key ID (payment placeholder)       | No       |
| `RAZORPAY_KEY_SECRET`   | Razorpay secret (payment placeholder)       | No       |
| `NODE_ENV`              | `development` or `production`               | Yes      |

### Client (`client/.env`)

| Variable           | Description                          |
|--------------------|--------------------------------------|
| `VITE_API_URL`     | Backend API base URL                 |
| `VITE_SOCKET_URL`  | Backend Socket.IO URL                |

---

## 🌐 Deployment

### Frontend → Vercel

1. Push `agromart/client` to GitHub (or the whole repo)
2. Go to [vercel.com](https://vercel.com) → New Project → Import repo
3. Set **Root Directory** to `client`
4. Add environment variables:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
   - `VITE_SOCKET_URL` = `https://your-backend.onrender.com`
5. Deploy — Vercel auto-handles SPA routing via `client/vercel.json`

### Backend → Render

1. Go to [render.com](https://render.com) → New → Web Service
2. Connect your GitHub repo
3. Set **Root Directory** to `server`
4. **Build command:** `npm install`
5. **Start command:** `node index.js`
6. Add environment variables in the Render dashboard:
   - `MONGO_URI` — your MongoDB Atlas connection string
   - `JWT_SECRET` — a strong random secret
   - `CLIENT_URL` — your Vercel frontend URL
   - `NODE_ENV` = `production`
   - Cloudinary vars (optional)

### Database → MongoDB Atlas

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create free cluster
2. Add a database user (username + password)
3. Whitelist IP: `0.0.0.0/0` (allow all — for Render)
4. Get connection string and set as `MONGO_URI` in Render

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/agromart?retryWrites=true&w=majority
```

5. After deploy, run the seed script against Atlas:
   ```bash
   # In server/.env, set MONGO_URI to your Atlas URI, then:
   cd server && npm run seed
   ```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint             | Description        | Auth |
|--------|----------------------|--------------------|------|
| POST   | `/api/auth/register` | Register user      | —    |
| POST   | `/api/auth/login`    | Login              | —    |
| GET    | `/api/auth/me`       | Get current user   | JWT  |
| PUT    | `/api/auth/password` | Update password    | JWT  |

### Products
| Method | Endpoint                   | Description              | Auth        |
|--------|----------------------------|--------------------------|-------------|
| GET    | `/api/products`            | List (filter/search)     | —           |
| GET    | `/api/products/featured`   | Featured products        | —           |
| GET    | `/api/products/my`         | Farmer's own listings    | Farmer      |
| GET    | `/api/products/:id`        | Single product           | —           |
| POST   | `/api/products`            | Create listing           | Farmer      |
| PUT    | `/api/products/:id`        | Update listing           | Farmer/Admin|
| DELETE | `/api/products/:id`        | Delete listing           | Farmer/Admin|

### Orders
| Method | Endpoint                    | Description              | Auth   |
|--------|-----------------------------|--------------------------|--------|
| POST   | `/api/orders`               | Place order              | Buyer  |
| GET    | `/api/orders/my`            | Buyer's orders           | Buyer  |
| GET    | `/api/orders/farmer`        | Farmer's incoming orders | Farmer |
| GET    | `/api/orders/analytics`     | Farmer sales analytics   | Farmer |
| GET    | `/api/orders/:id`           | Single order             | JWT    |
| PUT    | `/api/orders/:id/status`    | Update status            | Farmer |
| PUT    | `/api/orders/:id/cancel`    | Cancel order             | Buyer  |
| PUT    | `/api/orders/:id/dispute`   | Raise dispute            | Buyer  |

### Cart
| Method | Endpoint              | Description         | Auth  |
|--------|-----------------------|---------------------|-------|
| GET    | `/api/cart`           | Get cart            | Buyer |
| POST   | `/api/cart`           | Add item            | Buyer |
| PUT    | `/api/cart/:productId`| Update quantity     | Buyer |
| DELETE | `/api/cart/:productId`| Remove item         | Buyer |
| DELETE | `/api/cart`           | Clear cart          | Buyer |

### Users
| Method | Endpoint                 | Description            | Auth |
|--------|--------------------------|------------------------|------|
| GET    | `/api/users/farmers`     | List all farmers       | —    |
| GET    | `/api/users/farmers/:id` | Farmer profile         | —    |
| PUT    | `/api/users/profile`     | Update own profile     | JWT  |

### Reviews
| Method | Endpoint                        | Auth  |
|--------|---------------------------------|-------|
| POST   | `/api/reviews/product/:id`      | Buyer |
| POST   | `/api/reviews/user/:id`         | JWT   |
| GET    | `/api/reviews/product/:id`      | —     |
| GET    | `/api/reviews/user/:id`         | —     |

### Messages
| Method | Endpoint                         | Auth |
|--------|----------------------------------|------|
| POST   | `/api/messages`                  | JWT  |
| GET    | `/api/messages/conversations`    | JWT  |
| GET    | `/api/messages/:userId`          | JWT  |

### Admin (all require Admin JWT)
| Method | Endpoint                          | Description         |
|--------|-----------------------------------|---------------------|
| GET    | `/api/admin/stats`                | Dashboard stats     |
| GET    | `/api/admin/users`                | All users           |
| PUT    | `/api/admin/users/:id/toggle`     | Block/unblock user  |
| PUT    | `/api/admin/users/:id/verify`     | Verify farmer       |
| GET    | `/api/admin/products`             | All products        |
| PUT    | `/api/admin/products/:id/feature` | Toggle featured     |
| GET    | `/api/admin/orders`               | All orders          |
| PUT    | `/api/admin/orders/:id/dispute`   | Resolve dispute     |

---

## ⚡ Real-Time Events (Socket.IO)

The client connects with a JWT token via `socket.handshake.auth.token`.

| Event (emit)      | Payload                          | Description              |
|-------------------|----------------------------------|--------------------------|
| `send_message`    | `{ receiverId, text, productId }`| Send a chat message      |
| `typing`          | `{ receiverId }`                 | Show typing indicator    |
| `stop_typing`     | `{ receiverId }`                 | Hide typing indicator    |
| `mark_read`       | `{ senderId }`                   | Mark messages as read    |

| Event (listen)    | Description                      |
|-------------------|----------------------------------|
| `receive_message` | New message from another user    |
| `message_sent`    | Confirmation of sent message     |
| `user_typing`     | Another user is typing           |
| `user_stop_typing`| Another user stopped typing      |
| `online_users`    | Array of currently online userIds|
| `messages_read`   | Messages marked read by receiver |

---

## 🎨 Design System

| Token         | Value       | Usage                        |
|---------------|-------------|------------------------------|
| Forest Green  | `#1F3D2B`   | Navbar, footer, headings     |
| Cream         | `#FAF7F2`   | Page background              |
| Terracotta    | `#E8823A`   | CTA buttons, accents         |
| White         | `#FFFFFF`   | Cards                        |

Tailwind custom classes: `btn-primary`, `btn-outline`, `btn-ghost`, `card`, `input-field`, `section-title`, `badge-verified`, `badge-organic`

---

## 🛠 Tech Stack

| Layer       | Technology                                   |
|-------------|----------------------------------------------|
| Frontend    | React 18, Vite, Tailwind CSS 3, React Router |
| Backend     | Node.js, Express 4                           |
| Database    | MongoDB, Mongoose 8                          |
| Auth        | JWT (jsonwebtoken + bcryptjs)                |
| Real-time   | Socket.IO 4                                  |
| Charts      | Recharts                                     |
| Images      | Cloudinary (or local disk fallback)          |
| Deploy FE   | Vercel                                       |
| Deploy BE   | Render / Railway                             |
| DB Hosting  | MongoDB Atlas                                |

---

## 📋 Features Checklist

- [x] Farmer / Buyer / Admin role-based auth (JWT)
- [x] Farmer dashboard: add/edit/delete listings, view orders, analytics chart
- [x] Buyer dashboard: browse, cart, checkout, order tracking, history
- [x] Admin panel: manage users, verify farmers, feature products, resolve disputes
- [x] Real-time chat with Socket.IO (typing indicators, read receipts, online presence)
- [x] Product reviews & star ratings (verified purchase badge)
- [x] Location-based filtering (city search)
- [x] Image upload (Cloudinary or local fallback)
- [x] Payment method selection (COD / Razorpay / UPI placeholder)
- [x] Fully responsive mobile-first layout
- [x] Seed script with realistic sample data
- [x] Deploy-ready (Vercel + Render + MongoDB Atlas)

---

## 📄 License

MIT — free to use for personal and commercial projects.
