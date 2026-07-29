# StyleSense AI 👗✨

StyleSense AI is a modern, production-ready full-stack AI Fashion Stylist and Digital Wardrobe Manager application.

## 🚀 Tech Stack

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (with Glassmorphism, Dark/Light mode theme engine, custom Outfit font)
- **State & Router**: React Context API, React Router v6
- **HTTP Client**: Axios (with Bearer token & 401 interceptors)
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL (SQLAlchemy ORM with SQLite auto-fallback for zero-config local run)
- **Authentication**: JWT Tokens (jose + passlib bcrypt) & Google OAuth SSO
- **AI Engine**: Contextual outfit generation, color harmony theory algorithms, and real-time fashion concierge chat

---

## 📁 Folder Structure

```text
StyleSense AI/
├── backend/
│   ├── app/
│   │   ├── core/           # Security & Settings configuration
│   │   ├── models/         # SQLAlchemy DB models (User, WardrobeItem, Outfit)
│   │   ├── schemas/        # Pydantic validation schemas
│   │   ├── services/       # AuthService, WardrobeService, AIStylistService
│   │   ├── routers/        # FastAPI endpoints (auth, users, wardrobe, stylist, outfits)
│   │   ├── database.py     # DB Engine & Session factory
│   │   └── main.py         # FastAPI main entrypoint with CORS & routes
│   ├── requirements.txt
│   ├── .env.example
│   └── run.py              # CLI Server Launcher
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/     # Navbar, Sidebar, ThemeToggle, Modal
│   │   │   ├── auth/       # LoginForm, RegisterForm, GoogleOAuthButton
│   │   │   ├── wardrobe/   # WardrobeGrid, ClothingCard, AddItemModal, WardrobeFilters
│   │   │   ├── stylist/    # AIOutfitGenerator, StyleChat, ColorPalettePicker, StyleScoreWidget
│   │   │   └── outfits/    # OutfitCanvas, SavedOutfitsGrid
│   │   ├── context/        # ThemeContext, AuthContext, WardrobeContext
│   │   ├── pages/          # Home, Dashboard, WardrobePage, AIStylistPage, StudioPage, ProfilePage, Auth
│   │   ├── services/       # api, authService, wardrobeService, stylistService
│   │   ├── utils/          # Constants & palettes
│   │   ├── App.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🛠️ Quick Start & Running Locally

### 1. Start Backend API Server
```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
python run.py
```
> The API will start at **http://localhost:8000** (Interactive Swagger docs at **http://localhost:8000/docs**)

### 2. Start Frontend Dev Server
```bash
cd frontend
npm install
npm run dev
```
> The web application will launch at **http://localhost:3000**

---

## ✨ Features
1. **JWT & Google OAuth Authentication**: User registration, login, JWT token persistent state.
2. **Digital Closet Catalog**: Manage garments, color hex codes, formality scales, occasions, and categories.
3. **AI Outfit Architect**: Generates tailored outfits adapting to weather, occasion, style vibe, and color theory ratios.
4. **Color Harmony Analysis**: Live palette score visualizer and style match ratings.
5. **Interactive Outfit Studio**: Drag/select mix-and-match canvas for saving custom lookbooks.
6. **Dark & Light Mode**: Seamless theme toggle with rich glassmorphic aesthetics.
