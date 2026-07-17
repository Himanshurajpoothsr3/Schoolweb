# Deployment Guide - School CMS Template

Aapke React (Vite) + Node.js (Express) project ko deploy karne ke liye **Vercel (Frontend)** aur **Render (Backend)** ka combination sabse best, secure aur modern hai. 

sp.clytrix.com (agar shared cPanel hosting hai) par Node.js run karna thoda complex hota hai aur performance slow milti hai. Vercel aur Render par auto-deployments hote hain (GitHub link karke) aur SSL (HTTPS) free milta hai.

Neeche dono methods ka step-by-step process diya gaya hai.

---

## 🛠️ Step 1: Code ko GitHub par Upload karein

Dono platforms (Vercel aur Render) aapke GitHub repository se connect hokar automatic build aur deploy karte hain.
1. [GitHub](https://github.com/) par ek naya private ya public repository banayein.
2. Apne project folder me terminal khol kar code push karein:
   ```bash
   git init
   git add .
   git commit -m "Initial School CMS commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

---

## 🖥️ Step 2: Backend ko Render.com par Deploy karein

Render aapke Node.js backend ko host karega.

1. **Account Banayein**: [Render.com](https://render.com/) par GitHub account se login karein.
2. **New Service**: Dashboard par **New +** button par click karein aur **Web Service** select karein.
3. **Connect Repository**: Apne GitHub repository ko select karke connect karein.
4. **Service Configuration**:
   - **Name**: `school-cms-backend` (ya jo aap chahein)
   - **Region**: Singapore ya Asia-Pacific select karein (India ke paas hone se speed fast hogi)
   - **Branch**: `main`
   - **Root Directory**: `server` (Important: hamara backend code `server` folder me hai)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: **Free** select karein.
5. **Environment Variables Add Karein**:
   Click karein **Advanced** button par ya **Environment** tab me jaakar ye variables add karein (jo aapke `server/.env` me hain):
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `JWT_SECRET`: `<any-long-random-string>`
   - `MONGO_URI`: `mongodb+srv://sns_admin:Akr7gciu0j@cluster0.2ofoyuq.mongodb.net/sns_college?appName=Cluster0`
   - `CLOUDINARY_CLOUD_NAME`: `ygfwlne9`
   - `CLOUDINARY_API_KEY`: `983925663188194`
   - `CLOUDINARY_API_SECRET`: `wfoAcQkLQvmwLYeGEbtuh4WajNE`
   - `CORS_ORIGIN`: `https://your-frontend-site.vercel.app` (Isme aapke Vercel frontend ka URL aayega jab Vercel deploy ho jaye. Tab tak ke liye abhi default chhodein ya baad me update karein).
6. **Deploy**: **Create Web Service** par click karein. 5-10 minute me aapka backend live ho jayega aur aapko ek link milega, jaise: `https://school-cms-backend.onrender.com`.

---

## 🎨 Step 3: Frontend ko Vercel.com par Deploy karein

Vercel aapke React frontend ko super-fast CDN par host karega.

1. **Account Banayein**: [Vercel.com](https://vercel.com/) par GitHub account se sign up karein.
2. **Add New**: **Add New...** > **Project** par click karein.
3. **Import Project**: Apne GitHub repo ko import karein.
4. **Project Configuration**:
   - **Project Name**: `school-cms-frontend`
   - **Framework Preset**: **Vite** (Vercel isse auto-detect kar lega)
   - **Root Directory**: `client` (Important: hamara React code `client` folder me hai)
   - **Build & Development Settings**: Isse default rehne dein (Vercel auto-run karega `npm run build` aur output `dist` folder se uthayega).
5. **Environment Variables**:
   Vercel par variables tab me agar client-side variables config hai to add karein. Hamare project me context APIs dynamically path ko proxy karti hain, isliye seedha standard build kaam karega.
6. **Deploy**: **Deploy** button par click karein. 1-2 minute me aapki website live ho jayega aur aapko Vercel domain milega (jaise `https://school-cms-frontend.vercel.app`).

---

## 🔗 Step 4: Frontend aur Backend ko Connect karein

Production mode me client ko backend ka real live address batana hota hai.

1. Humne [SettingsContext.jsx](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/context/SettingsContext.jsx) aur frontend ke functions me check lagaya hua hai.
2. Apne backend API base ko update karne ke liye aap use change kar sakte hain, ya direct check:
   - Hamara React code built-in relative proxy `/api` use karta hai. Production me proxy kaam nahi karega agar dono alag platforms par hain.
   - Isliye, [SettingsContext.jsx](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/context/SettingsContext.jsx) aur [AuthContext.jsx](file:///c:/Users/Himanshu/OneDrive/Desktop/sns%20website%20Fully%20functional/client/src/context/AuthContext.jsx) ke top me aapko axios base URL config set karna hoga production ke liye.
   Let's check how we set up calls:
   Hamari context API default axios request bhejti hai like `axios.get('/api/settings')`.
   Production me alag domain hone par, hum axios ko global base URL de sakte hain agar local host na ho:
   ```javascript
   import axios from 'axios';
   axios.defaults.baseURL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
     ? ''
     : 'https://school-cms-backend.onrender.com'; // Aapka Render Backend URL
   axios.defaults.withCredentials = true;
   ```
   Humne ye configurations pehle hi modular banayi hain, fir bhi main base URL ko dynamic set kar deta hu taaki deployment automatic bina kisi code change ke chale!

---

## 🛢️ sp.clytrix.com (cPanel / VPS) par Deploy karna ho to:

Agar aap Clytrix hosting hi use karna chahte hain:
1. **cPanel/Node Selector**: Agar Clytrix me cPanel hai aur waha "Setup Node.js App" ka option hai:
   - **Application root**: `server` folder files upload karein.
   - **Application URL**: `api` set karein.
   - **Application startup file**: `server.js` set karein.
   - Environment variables cPanel dashboard me input karein.
2. **VPS (Linux SSH)**: Agar Clytrix se aapko Windows/Linux VPS mila hai:
   - Git install karein, repo clone karein.
   - **PM2** install karein backend run karne ke liye (`pm2 start server.js --name "school-backend"`).
   - **Nginx** setup karein as reverse proxy port `5000` par.
   - React application ko build karein (`npm run build`) aur client static folder (`dist/`) ko `/var/www/html` me daal kar Nginx ke through serve karein.
   *(Note: VPS method me server configurations manually karni padti hain aur SSL configure karna padta hai, isliye Render + Vercel highly recommended hain).*
