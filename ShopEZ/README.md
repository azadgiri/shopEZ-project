# 🚀 ShopEZ – E-commerce Stock Trading Platform

A full-stack **MERN** application where users can browse stocks, view price trends, simulate buying and selling stocks using virtual money, and manage their investment portfolio. Includes an **Admin Dashboard** for stock management and platform monitoring.

![MERN](https://img.shields.io/badge/Stack-MERN-brightgreen) ![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

### User Features
- **Virtual Trading** – Start with $100,000 virtual balance
- **Live Market** – Stock prices update every 10 seconds
- **Portfolio Tracking** – Real-time profit/loss calculations
- **Transaction History** – Complete trade log
- **Price Charts** – Historical price visualization with Chart.js

### Admin Features
- **Stock Management** – Add, edit, and delete stock listings
- **User Monitoring** – View all registered users
- **Transaction Oversight** – Monitor all platform trades

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite, React Router v6, Axios, Bootstrap 5, React-Bootstrap, Chart.js, React-Toastify, React-Icons |
| **Backend** | Node.js, Express.js, Mongoose |
| **Database** | MongoDB |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Other** | cors, dotenv |

---

## 📁 Project Structure

```
shopez/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # Auth context (Context API)
│   │   ├── pages/             # Page components
│   │   ├── services/          # API service (Axios)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                    # Node.js Backend
│   ├── config/                # DB configuration
│   ├── controllers/           # Route handlers
│   ├── middleware/             # Auth, admin, error handlers
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API routes
│   ├── utils/                 # Seed data, stock simulator
│   ├── server.js
│   └── package.json
└── README.md
```

---

## ⚙️ Environment Variables

### Backend (`server/.env`)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopez
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend (`client/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v18+)
- **MongoDB** (local or Atlas)

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Seed the Database

```bash
cd server
npm run seed
```

This creates 12 sample stocks and an admin user:
- **Admin Login**: `admin@shopez.com` / `admin123`

### 3. Start the Application

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/profile` | Get user profile (protected) |

### Stocks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stocks` | Get all stocks |
| GET | `/api/stocks/:symbol` | Get stock by symbol |
| POST | `/api/stocks` | Create stock (admin) |
| PUT | `/api/stocks/:id` | Update stock (admin) |
| DELETE | `/api/stocks/:id` | Delete stock (admin) |

### Trading
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/trade/buy` | Buy stock shares |
| POST | `/api/trade/sell` | Sell stock shares |

### Portfolio
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/portfolio` | Get user portfolio |
| GET | `/api/portfolio/transactions` | Get transaction history |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | Get all users (admin) |
| GET | `/api/admin/transactions` | Get all transactions (admin) |

---

## 🚢 Deployment

### Backend (Render / Railway)
1. Set environment variables in the dashboard
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Update `MONGO_URI` to use MongoDB Atlas

### Frontend (Vercel / Netlify)
1. Set root directory to `client`
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set `VITE_API_URL` to your deployed backend URL

---

## 📜 License

This project is open source under the [MIT License](LICENSE).
