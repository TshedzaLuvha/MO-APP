
# PrimeServ Dashboard

A live dashboard demo for **steam turbine & compressor projects**, powered by React (frontend) and Express (backend).  
This project is preloaded with the first 10 rows from your spreadsheet.

---

## 🚀 Features
- React frontend with fallback data
- Express backend serving project list
- Auto fetch projects from backend, fallback to frontend dummy data if backend not available
- Ready to deploy to **StackBlitz** or run locally

---

## 📦 Installation & Running Locally

1. Clone the repo or unzip the provided project folder:
   ```bash
   git clone <your-repo-url>
   cd prime-serv-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend + frontend together (using Vite for frontend and Express for backend):
   ```bash
   npm run dev
   ```

   Or run backend only:
   ```bash
   npm run server
   ```

   And in another terminal, run frontend:
   ```bash
   npm run client
   ```

4. Open your browser at:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000/api/projects

---

## 🌐 Running on StackBlitz

1. Push this project to a **GitHub repository**.
2. Open it in StackBlitz using the following format:

   ```
   https://stackblitz.com/github/<your-username>/<your-repo>
   ```

   Replace `<your-username>` and `<your-repo>` with your GitHub details.

3. StackBlitz will auto-install dependencies and run both backend and frontend.

---

## 📊 API

The backend serves project data from `/api/projects`. Example:

```json
[
  {
    "mo_id": "P001",
    "equipment": "Steam Turbine Rotor",
    "scope": "Full Inspection",
    "priority": "High",
    "status": "Planning",
    "nextAction": "Engineering",
    "progress": 15
  }
]
```

---

## 🛠 Technologies
- **Frontend:** React 18, Vite
- **Backend:** Express, Node.js
- **Styling:** Tailwind-ready (basic CSS provided)

---

## 📌 Notes
- The frontend has a `fallbackProjects` array in case the backend API is not available.
- You can extend `server.js` to connect to a real database or spreadsheet sync later.
