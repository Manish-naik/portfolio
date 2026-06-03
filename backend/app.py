import os
import sqlite3
from datetime import datetime
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
# Enable CORS for frontend requests
CORS(app, resources={r"/api/*": {"origins": "*"}})

DATABASE = os.path.join(os.path.dirname(__file__), "portfolio.db")

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with sqlite3.connect(DATABASE) as conn:
        cursor = conn.cursor()
        # Create messages table (remains private)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)
        # Create stats table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS stats (
                key TEXT PRIMARY KEY,
                value INTEGER NOT NULL
            )
        """)
        # Initialize visits count if it doesn't exist
        cursor.execute("INSERT OR IGNORE INTO stats (key, value) VALUES ('visits', 0)")
        
        # Create guestbook table (public-facing)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS guestbook (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                title_company TEXT NOT NULL,
                favorite_tech TEXT NOT NULL,
                greeting TEXT NOT NULL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)
        
        # Seed guestbook if it has no entries
        cursor.execute("SELECT COUNT(*) FROM guestbook")
        count = cursor.fetchone()[0]
        if count == 0:
            seed_data = [
                ("Sarah Connor", "Tech Recruiter at Cyberdyne", "Python", "Impressive ML hazard detection pipeline! Extremely clean codebase, Manish."),
                ("Nitin Kumar", "Senior DevOps Engineer", "React", "The custom bioluminescent scroll depth sonar is amazing! Very neat full-stack work."),
                ("Prof. K. Rao", "YIT CSE Dept", "ML", "Great work on the blood bank management system. Proud to see you applying modern tech in your academic years!")
            ]
            cursor.executemany(
                "INSERT INTO guestbook (name, title_company, favorite_tech, greeting) VALUES (?, ?, ?, ?)",
                seed_data
            )
        conn.commit()

# Initialize DB on start
init_db()

PORTFOLIO_DATA = {
    "name": "Manish Naik",
    "role": "Computer Science Engineering Student & Full-Stack Developer",
    "headline": "Building intelligent, scalable full-stack applications and machine learning systems.",
    "intro": "I am a Computer Science & Engineering student at Yenepoya Institute of Technology. I am deeply passionate about engineering end-to-end full-stack applications, designing robust databases, and developing real-time machine learning pipelines.",
    "socials": {
        "github": "https://github.com/manishnaik030",
        "linkedin": "https://linkedin.com/in/manish-naik",
        "email": "manishnaik030@gmail.com",
        "phone": "+917760727474",
        "address": "Shivanagara, Moodushedde, Vamanjoor, Mangalore-575028"
    },
    "objective": "I want to secure a position in a company that challenges my skills, updates my current knowledge, and sharpens my training. I want to broaden my horizons and gain a different perspective so that I can look at the same thing from a variety of angles.",
    "journey": [
        {
            "period": "2022 — 2026",
            "title": "Yenepoya Institute Of Technology",
            "detail": "B.E in Computer Science Engineering (CSE) · Moodbidri, India. Focusing on core systems, databases, web architecture, and machine learning."
        },
        {
            "period": "2020 — 2022",
            "title": "Padua Pre University College",
            "detail": "PUC - Science (PCMC) · Mangalore, India. Foundations in physics, chemistry, mathematics, and computer science."
        }
    ],
    "skills": [
        { "name": "Python", "category": "Programming Languages", "highlight": True },
        { "name": "Javascript", "category": "Programming Languages", "highlight": True },
        { "name": "C", "category": "Programming Languages", "highlight": False },
        { "name": "C++", "category": "Programming Languages", "highlight": False },
        { "name": "MongoDB", "category": "Database", "highlight": True },
        { "name": "SQL", "category": "Database", "highlight": True },
        { "name": "React", "category": "Web Development", "highlight": True },
        { "name": "Node.js", "category": "Web Development", "highlight": True },
        { "name": "HTML", "category": "Web Development", "highlight": False },
        { "name": "CSS", "category": "Web Development", "highlight": False },
        { "name": "Machine learning libraries", "category": "Others", "highlight": True },
        { "name": "Team work", "category": "Soft Skills", "highlight": False },
        { "name": "Continuous learning", "category": "Soft Skills", "highlight": False }
    ],
    "projects": [
        {
            "title": "Blood Bank Management System",
            "detail": "Built a management system focused on streamlining and automating all key processes in blood donation and inventory tracking.",
            "tech": ["React", "Node.js", "Express", "MongoDB", "CSS"]
        },
        {
            "title": "AI Chatbot (Swift Support)",
            "detail": "Built a full-stack AI chatbot using Node.js/Express and Google Gemini with a user-attractive UI, chat history, and server-side logging.",
            "tech": ["React", "Node.js", "Google Gemini API", "Express", "Tailwind"]
        },
        {
            "title": "Road Hazard Detection and Alert System",
            "detail": "Developed a real-time detection pipeline using machine learning algorithms to identify road hazards like potholes and obstacles. Integrated an instant alert system to warn drivers, enhancing vehicular safety and situational awareness.",
            "tech": ["Python", "Machine Learning", "Computer Vision", "APIs", "Twilio"]
        }
    ],
    "interests": [
        "Exploring new technologies",
        "AI project development",
        "Continuous Learner"
    ]
}

@app.route("/api/portfolio", methods=["GET"])
def get_portfolio():
    """Serves full dynamic portfolio configuration."""
    return jsonify(PORTFOLIO_DATA)

@app.route("/api/contact", methods=["POST"])
def post_contact():
    """Handles contact submissions and persists them to SQLite database."""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "Invalid JSON request payload."}), 400
        
        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        message = data.get("message", "").strip()
        
        # Simple backend validation
        if not name or not email or not message:
            return jsonify({"success": False, "error": "All fields (name, email, message) are required."}), 400
        
        if "@" not in email:
            return jsonify({"success": False, "error": "Please provide a valid email address."}), 400
        
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
                (name, email, message)
            )
            conn.commit()
            
        print(f"[BACKEND LOG] Saved message from {name} ({email}) at {datetime.now()}")
        return jsonify({"success": True, "message": "Your message was transmitted and saved to the SQLite database!"})
        
    except Exception as e:
        print(f"[BACKEND ERROR] Failed to save contact message: {e}")
        return jsonify({"success": False, "error": "Internal server database error."}), 500

@app.route("/api/guestbook", methods=["POST"])
def post_guestbook():
    """Saves a new public guestbook entry and registers a technology stack vote."""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "Invalid JSON request payload."}), 400
        
        name = data.get("name", "").strip()
        title_company = data.get("title_company", "").strip()
        favorite_tech = data.get("favorite_tech", "").strip()
        greeting = data.get("greeting", "").strip()
        
        if not name or not title_company or not favorite_tech or not greeting:
            return jsonify({"success": False, "error": "All fields (name, title/company, favorite technology, greeting) are required."}), 400
            
        allowed_techs = ["Python", "React", "ML", "SQL", "WebDev"]
        if favorite_tech not in allowed_techs:
            return jsonify({"success": False, "error": f"Invalid favorite technology. Must be one of {allowed_techs}."}), 400
            
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO guestbook (name, title_company, favorite_tech, greeting) VALUES (?, ?, ?, ?)",
                (name, title_company, favorite_tech, greeting)
            )
            conn.commit()
            
        print(f"[BACKEND LOG] Public Guestbook sign from {name} ({title_company}) voting for {favorite_tech}")
        return jsonify({"success": True, "message": "Your greeting has been logged in the Visitor Guestbook!"})
        
    except Exception as e:
        print(f"[BACKEND ERROR] Failed to save guestbook entry: {e}")
        return jsonify({"success": False, "error": "Internal server database error."}), 500

@app.route("/api/guestbook", methods=["GET"])
def get_guestbook():
    """Retrieves all public guestbook signatures ordered by time descending."""
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, title_company, favorite_tech, greeting, timestamp FROM guestbook ORDER BY id DESC")
        rows = cursor.fetchall()
        entries = [dict(row) for row in rows]
        conn.close()
        return jsonify(entries)
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route("/api/poll", methods=["GET"])
def get_poll():
    """Compiles and returns aggregated votes for favorite technologies."""
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("SELECT favorite_tech, COUNT(*) as votes FROM guestbook GROUP BY favorite_tech")
        rows = cursor.fetchall()
        votes_dict = {row["favorite_tech"]: row["votes"] for row in rows}
        conn.close()
        
        # Ensure all technologies are present with at least 0 votes
        allowed_techs = ["Python", "React", "ML", "SQL", "WebDev"]
        poll_data = [{"name": tech, "votes": votes_dict.get(tech, 0)} for tech in allowed_techs]
        
        return jsonify(poll_data)
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route("/api/stats", methods=["GET"])
def get_stats():
    """Increments the page visitor counter and returns the updated count."""
    try:
        with sqlite3.connect(DATABASE) as conn:
            cursor = conn.cursor()
            # Increment value in stats table
            cursor.execute("UPDATE stats SET value = value + 1 WHERE key = 'visits'")
            conn.commit()
            
            # Fetch the updated value
            cursor.execute("SELECT value FROM stats WHERE key = 'visits'")
            row = cursor.fetchone()
            visits = row[0] if row else 0
            
        return jsonify({"visits": visits})
    except Exception as e:
        print(f"[BACKEND ERROR] Failed to update stats: {e}")
        # Graceful fallback: return 1
        return jsonify({"visits": 1})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
