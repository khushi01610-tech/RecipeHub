# 🍳 RecipeHub - Professional Recipe Social Network

RecipeHub is a full-stack Recipe Social Network designed for food enthusiasts, home cooks, and master chefs. Styled with a warm culinary theme featuring cream backdrops, energetic food orange accents, fresh sage highlights, and rich earthy browns, RecipeHub allows users to share recipes, follow chefs, build custom social feeds, save meals to favorites, and interact through likes and comments.

---

## 🌟 Key Features

1. **User Authentication & Profiles**: JWT-based sign-up and sign-in. Dynamic user profiles showcasing bios, profile avatars, followers, following counts, and personal recipe collections.
2. **Interactive Recipe Studio**: Create, edit, and publish detailed recipes with dynamic list builders for ingredients and step-by-step instructions.
3. **Advanced Catalog Search & Filters**: Search recipes by name, ingredient, cuisine, or category. Filter by cooking time sliders, difficulty, meal type, and cuisine.
4. **Interactive Cooking Details View**: View recipes with checkable ingredient items (scratch off ingredients as you cook!), numbered cooking steps, like/unlike toggles, and bookmarking.
5. **Community Interaction & Comments**: Engage in live recipe discussion threads with avatar-rich comments.
6. **Social Following & Personalized Feed**: Follow your favorite chefs to get an intelligent personalized social feed (`/feed`) of their latest creations.
7. **Admin Moderation Panel**: Dedicated control panel for administrators to monitor platform metrics, moderate users, remove offensive recipes, and audit contact messages.
8. **Contact & Inquiry System**: Support form logging user queries directly into MongoDB.
9. **Automatic Database Seeder**: Automatically populates 3 rich user accounts (Admin, Chef Mario, Baker Sarah) and 6 gourmet recipes with reviews on first boot if the database is empty.

---

## 📂 Project Directory Structure

```text
workspace/
├── backend/
│   ├── config/db.js          # MongoDB connection configuration
│   ├── middleware/           # authMiddleware (JWT & admin role guards)
│   ├── models/               # User, Recipe, Comment, Favorite, Contact Schemas
│   ├── routes/               # API endpoints (auth, users, recipes, contacts, admin)
│   ├── .env                  # Port, MongoDB URI, and JWT Secret details
│   ├── package.json          # Node dependencies (Express, Mongoose, JWT, BcryptJS, Cors)
│   └── server.js             # Express app server & automatic database seeder
├── frontend/
│   ├── public/               # Web icons & static assets
│   ├── src/
│   │   ├── components/       # Shared UI (Navbar, Footer, RecipeCard, Route Guards)
│   │   ├── context/          # AuthContext (React auth provider + Axios configuration)
│   │   ├── pages/            # Core views (Home, Recipes, RecipeDetails, CreateRecipe, etc.)
│   │   ├── App.jsx           # Application router & layout wrapping
│   │   ├── index.css         # Tailwind directives, culinary color themes & custom scrollbar
│   │   └── main.jsx          # React Vite entry point
│   ├── package.json          # Frontend dependencies (React, React Router, Tailwind, Axios)
│   ├── tailwind.config.js    # Custom food color palette tokens
│   └── vite.config.js        # Vite compiler setup and API proxy configurations
└── README.md                 # Documentation & Setup Instructions
```

---

## 🛠️ Setup & Execution Instructions

Follow these steps to run both the backend server and frontend client.

### Prerequisites
- [Node.js](https://nodejs.org) (v18+ recommended)
- [MongoDB](https://www.mongodb.com) running locally (`mongodb://localhost:27017`) or a MongoDB Atlas connection string.

### Step 1: Backend Configuration
Navigate to the `backend/` directory. Check the `.env` file for your local environment:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/recipehub
JWT_SECRET=supersecretjwtkeyforrecipehubnetwork
```

### Step 2: Launch Backend Server
In your terminal, navigate to the `backend` folder and run:
```bash
cd backend
npm install
npm run dev
```
*The Express server will launch on port `5000` and automatically populate the database with initial users and sample recipes if empty.*

### Step 3: Launch Frontend Client
In a second terminal, navigate to the `frontend` folder and run:
```bash
cd frontend
npm install
npm run dev
```
*The Vite compilation will host the application at `http://localhost:3000` with requests proxied to the backend.*

---

## 🛡️ Pre-Seeded Evaluation Accounts

You can immediately sign in with these testing credentials:

| Role | Username / Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin` (or `admin@recipehub.com`) | `password123` | Full control center access (`/admin`) to delete users or recipes. |
| **Master Chef** | `chef_mario` (or `mario@recipehub.com`) | `password123` | Created Margherita Pizza & Roman Carbonara recipes. |
| **Pastry Chef** | `baker_sarah` (or `sarah@recipehub.com`) | `password123` | Created Lava Cake & Blueberry Pancakes recipes. |

You can also click **Register** to create your own chef profile and test standard user interactions!
