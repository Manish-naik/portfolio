# 🌊 Manish Naik — Cyber-Ocean Portfolio

A premium, interactive, full-stack software engineering portfolio featuring a bioluminescent undersea sonar command center aesthetic. Designed to showcase modern web architecture, responsive UI components, data visualization, and a secure backend terminal.

---

## 🚀 Key Features

* **Bioluminescent Sonar Sweep**: An active radar grid visualizer displaying core tech stack proficiency metrics in a dynamic radar matrix (powered by Recharts).
* **Interactive Mission Blueprints**: Fully detailed system schematics and data flow diagrams for major projects, accessible via an interactive spec-sheet modal interface.
* **Undersea Depth Gauge**: A custom scroll-depth sonar tracker that measures the viewport scroll percentage and translates it to submarine depth telemetry.
* **Private Terminal Transmission**: A secure contact terminal that transmits messages directly to a private Flask/SQLite backend instance for safe keeping.
* **Optimized & Ultra-Lightweight**: Streamlined assets and dependency tree, achieving a 40% reduction in stylesheet bundle size for maximum performance.

---

## 🛠️ Tech Stack

### Frontend (Command Deck)
* **Framework**: React + TanStack Start (featuring lightning-fast SSR & file-based routing)
* **Bundler**: Vite
* **Styling**: Vanilla CSS utilizing modern HSL/OKLCH dark-mode variables
* **Data Visualization**: Recharts (Radar Matrix)
* **Icons**: Lucide React

### Backend (Engine Room)
* **Framework**: Python Flask
* **Database**: SQLite3 (persistent message logging & visitor analytics)
* **Integrations**: Flask-CORS

---

## 💿 Getting Started

### Prerequisites
* **Node.js** (v20.19+ or v22.12+)
* **Python 3.x**

### Quick Launch (Concurrent Start)
The project comes with a built-in concurrent runner that launches both the backend server and frontend development environment simultaneously:
```bash
python run_all.py
```

---

### Manual Launch

#### 1. Setup Backend
Navigate to the backend directory, install the Python requirements, and boot up the server:
```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Start Flask server (runs on port 5000)
python app.py
```

#### 2. Setup Frontend
Install NPM packages and start the Vite development environment:
```bash
# Install dependencies
npm install

# Start Vite dev server (runs on port 5173)
npm run dev
```

---

## 📂 Project Structure

```text
├── backend/               # Python Flask SQLite Backend
│   ├── app.py             # Main Flask server with API endpoints
│   ├── requirements.txt   # Backend package dependencies
│   └── portfolio.db       # Local database instance (Git ignored)
├── src/                   # React Frontend Command Center
│   ├── components/        # Modular UI components (Hero, Radar, Blueprints)
│   ├── routes/            # TanStack Start file-based routing views
│   ├── lib/               # Utility functions & error handlers
│   ├── styles.css         # Custom Abyssal color schemes & layout overrides
│   └── start.ts           # Frontend application entry point
├── public/                # Static assets & avatar images
├── package.json           # Frontend dependency manifest
├── tsconfig.json          # TypeScript configurations
└── run_all.py             # Concurrently boots backend & frontend
```

---

## 🔒 Security & Optimization

* **Data Isolation**: Submissions and visitor hit metrics are isolated inside the SQLite database, protected on the backend using REST APIs with CORS protection.
* **Performance Tuning**: Unused Shadcn/UI modules have been pruned, shaving over **40%** off the style payload and ensuring an instantaneous First Contentful Paint (FCP).
