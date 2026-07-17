# S.N.S. Janta Intermediate College – Full-Stack Web Application

Welcome to the modernized, full-stack version of the S.N.S. Janta Intermediate College website. This project converts a static, client-side website into a secure, database-driven application with a custom administrative control panel.

All visual styles, transitions, animations, typography, and responsiveness remain **identical** to the original design, but the underlying mechanisms are now powered by a secure REST API.

---

## 🚀 Key Improvements

1. **Database Integration**: Dynamic announcements and photo gallery are fetched instantly on page load from MongoDB Atlas.
2. **Cloud Image Hosting**: Gallery images are uploaded directly to Cloudinary and their URLs are stored in MongoDB.
3. **Secure Auth**: Hardcoded credentials have been replaced with a secure JWT authentication system utilizing salted `bcryptjs` password hashing and cookie-based validation.
4. **No localStorage**: Removed all dependencies on `localStorage` (Announcements, Gallery, and Theme toggles are now managed via the backend APIs and secure HTTP cookies).
5. **Dedicated Admin Dashboard**: Accessible at `/admin` (via `/admin.html`), restricting access exclusively to authenticated administrators.
6. **Robust Security**: Protected with `helmet` security headers, `cors` domain validation, and endpoint `express-rate-limit` restrictions.

---

## 📂 Project Structure

```
sns-college-fullstack/
├── client/                     # Frontend Static Site (Netlify compatible)
│   ├── assets/                 # Image assets (campus.png, logo.png, etc.)
│   ├── index.html              # Main college homepage
│   ├── admin.html              # Admin dashboard view
│   ├── style.css               # Shared design system stylesheets
│   ├── script.js               # Homepage AJAX renderer & animation script
│   └── admin.js                # Admin view controller & file upload logic
│
└── server/                     # Backend REST API Node.js Service (Render compatible)
    ├── config/                 # Database & Cloudinary connections
    ├── controllers/            # Logic for auth, announcements, and gallery
    ├── middleware/             # Authorization (JWT), uploads (Multer), error handlers
    ├── models/                 # Mongoose schemas (Admin, Announcement, Gallery)
    ├── routes/                 # Express API router definitions
    ├── public/                 # Storage for fallback or server logs
    ├── utils/                  # Miscellaneous scripts or utility helpers
    ├── package.json            # Node backend dependency file
    └── server.js               # Express app initializer & route mounting
```

---

## ⚙️ Initial Setup & Local Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works perfectly)
- [Cloudinary](https://cloudinary.com/) account (free tier works perfectly)

### Step 1: Database Setup (MongoDB Atlas)
1. Log in to MongoDB Atlas and create a new cluster.
2. Under **Database Access**, create a user with read/write permissions. Note the username and password.
3. Under **Network Access**, add `0.0.0.0/9` (or allow access from anywhere temporarily) to allow Render and local connections.
4. Click **Connect** on your Database cluster, select **Drivers**, and copy the connection URI string.

### Step 2: Image Storage Setup (Cloudinary)
1. Sign up/Log in to Cloudinary.
2. Copy your **Cloud Name**, **API Key**, and **API Secret** from the main dashboard.

### Step 3: Configure Environment Variables
1. Navigate to the `server/` directory or root workspace.
2. Copy the `.env.example` file and rename it to `.env`:
   ```bash
   cp .env.example server/.env
   ```
3. Open the newly created `server/.env` file and input your MongoDB connection URI, Cloudinary API credentials, and desired default admin username and password.

### Step 4: Install Dependencies & Run Backend
1. Open your terminal, change directories to the `server` folder, and run:
   ```bash
   cd server
   npm install
   ```
2. Start the development server using `nodemon`:
   ```bash
   npm run dev
   ```
   *Note: On startup, the server will check if an administrator exists. If none is found, it will automatically seed an admin user with the values configured under `ADMIN_USERNAME` and `ADMIN_PASSWORD` in your `.env`.*

### Step 5: Run the Frontend locally
1. You can serve the `client/` folder using any static server tool (such as Live Server in VS Code, or Python `http.server`).
2. Alternatively, simply open `client/index.html` in your browser.
3. If running locally, `script.js` and `admin.js` will automatically query the local port `http://localhost:5000/api`. If deployed, they will fall back to querying your Render backend.

---

## ☁️ Deployment Instructions

### 1. Backend: Deploying to Render
1. Create a free account on [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your Git repository.
4. Set the following parameters:
   - **Name**: `sns-college-backend`
   - **Root Directory**: `server`
   - **Language**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Click **Advanced**, and add all environment variables defined in your `.env` (Render does not read local `.env` files).
6. Enable the Web Service. Render will build and deploy the backend. Copy your service URL (e.g. `https://sns-college-backend.onrender.com`).

### 2. Frontend: Deploying to Netlify
1. Create a free account on [Netlify](https://www.netlify.com/).
2. Click **Add new site** and choose **Deploy from Git** (or drag-and-drop upload the `client/` folder).
3. Set the following build options:
   - **Base directory**: `client`
   - **Build command**: *Leave blank* (since it is a static website)
   - **Publish directory**: `.` (which points to the `client/` directory root)
4. To allow Netlify to route clean URLs correctly (such as `/admin` mapping to `/admin.html` without trailing extensions), create a file named `_redirects` inside your `client/` folder with the following instruction:
   ```text
   /admin   /admin.html   200
   ```
5. Deploy the site. Open `client/script.js` and `client/admin.js` and replace the production URL fallback placeholder with your live Render backend API URL. Re-deploy.

---

## 🛡️ Security Features
- **HttpOnly Cookies**: JWT authentication tokens are signed with high-entropy keys and returned in HttpOnly cookies, protecting them from XSS extraction.
- **Helmet Headers**: Guards against sniffing, XSS injection, Clickjacking, and header alterations.
- **MongoDB Query Sanitization**: Automatic protection against NoSQL injection vectors.
- **Rate Limiters**: Restricts API calls to 100 requests per 15 minutes per IP, with a stricter limit of 15 attempts on the `/api/auth/login` endpoint.
