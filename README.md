# ⚡ Amplify Digital — Full Stack Landing Page

> A full-stack marketing agency landing page built to demonstrate frontend design, backend integration, and database management skills.



---

## 📌 About the Project

**Amplify Digital** is a fictional digital marketing agency website — built from scratch as a skills demonstration project. The goal was to build a production-quality, full-stack web application using only core web technologies with no frontend frameworks.

The project covers everything from UI design and animations to backend routing, form handling, and database storage.

---

## 🧠 Skills Demonstrated

| Skill | Implementation |
|---|---|
| 🎨 **UI/UX Design** | Glassmorphism, dark theme, gradient system, responsive layout |
| 📐 **CSS Architecture** | CSS custom properties, component-based styling, animations |
| ⚙️ **Vanilla JavaScript** | IntersectionObserver, requestAnimationFrame, DOM manipulation |
| 🐍 **Python / Flask** | Route handling, form processing, template rendering |
| 🗄️ **MySQL** | Schema design, CRUD operations, duplicate prevention |
| 📱 **Responsive Design** | Mobile-first breakpoints, flexible grid layouts |
| 🔧 **Performance** | No frameworks, optimized animations, lazy loading |
| 🔒 **Form Validation** | Client-side + server-side validation with error handling |

---

## ✨ Features Built

- 🎞️ **Scroll reveal animations** — IntersectionObserver API
- 🔢 **Animated counters** — requestAnimationFrame with easing
- 🔍 **Scroll spy** — active navbar link tracking
- 💬 **Modal system** — contact, pricing, case study, demo modals
- 💰 **Pricing modals** — 3 plan-specific forms with MySQL storage
- 📁 **Case study popups** — 6 detailed popups with CSS bar charts
- 🎬 **Watch Demo slideshow** — auto-play with loop and manual controls
- ❓ **FAQ accordion** — smooth open/close animation
- 📧 **Newsletter signup** — email validation + duplicate prevention
- 🗄️ **Full backend** — Flask routes saving all form data to MySQL
- 🔔 **Flash messages** — server-side acknowledgement system
- 📱 **Mobile menu** — hamburger navigation for small screens

---

## 📄 Page Sections

| # | Section | Description |
|---|---|---|
| 1 | 🔝 Navbar | Fixed glass nav with scroll spy + mobile menu |
| 2 | 🦸 Hero | Full-viewport with floating animated stat cards |
| 3 | 🏷️ Marquee | Infinite scrolling logos strip |
| 4 | 🏢 About | Animated counters + Watch Demo slideshow |
| 5 | 💡 Features | Feature cards + mock analytics dashboard |
| 6 | 🛠️ Services | 4 service rows with details |
| 7 | 📊 Stats | Full-width animated number counters |
| 8 | 🗺️ Process | 4-step process with connecting line |
| 9 | 📁 Case Studies | 6 cards with detailed popup modals + charts |
| 10 | 💬 Testimonials | Review grid with featured cards |
| 11 | 💰 Pricing | 3-tier pricing with plan request modals |
| 12 | ❓ FAQ | Accordion with 6 questions |
| 13 | 📬 Contact | Contact info + validated form |
| 14 | 🔗 Footer | Links, newsletter, social icons |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat&logo=html5&logoColor=white) | Page structure and semantics |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat&logo=css3&logoColor=white) | Styling, animations, glassmorphism |
| ![JS](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) | All frontend interactivity — zero dependencies |
| ![Python](https://img.shields.io/badge/-Python-3776AB?style=flat&logo=python&logoColor=white) | Backend logic |
| ![Flask](https://img.shields.io/badge/-Flask-000000?style=flat&logo=flask&logoColor=white) | Web framework and routing |
| ![MySQL](https://img.shields.io/badge/-MySQL-4479A1?style=flat&logo=mysql&logoColor=white) | Relational database |
| ![Lucide](https://img.shields.io/badge/-Lucide%20Icons-6366f1?style=flat) | Icon library via JS CDN |
| ![Fonts](https://img.shields.io/badge/-Plus%20Jakarta%20Sans-4285F4?style=flat&logo=googlefonts&logoColor=white) | Google Fonts typography |

---

## 📁 Project Structure

```
amplify-digital/
├── 🐍 app.py                  ← Flask routes and backend logic
├── ⚙️ config.py               ← MySQL config (excluded from GitHub)
├── 📋 requirements.txt        ← Python dependencies
├── 🗄️ schema.sql              ← MySQL database schema
├── 📄 templates/
│   └── index.html             ← Jinja2 HTML template
├── 🎨 static/
│   ├── css/style.css          ← Full stylesheet (Midnight Executive theme)
│   ├── js/script.js           ← All JavaScript interactions
│   └── images/demo/           ← Watch Demo slideshow images
└── 📘 README.md
```

---

## 🗄️ Database Schema

**3 tables:**

```sql
contacts       → name, email, subject, message, created_at
newsletter     → email, subscribed_at
plan_requests  → plan, name, email, company, phone, budget, goals, created_at
```

---

## 🚀 Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/zeel232006/amplify-digital.git
cd amplify-digital

# 2. Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create config.py with your MySQL credentials
# (see config.py.example for format)

# 5. Run schema.sql in MySQL Workbench

# 6. Start the server
python app.py

# 7. Open in browser
# http://127.0.0.1:5000
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--primary` | 🔵 Cyan `hsl(199 89% 60%)` | Buttons, links, highlights |
| `--secondary` | 🟣 Purple `hsl(262 83% 58%)` | Gradients, accents |
| `--accent` | 🩷 Pink `hsl(330 81% 60%)` | Decorative elements |
| `--bg` | 🌑 Navy `hsl(222 47% 11%)` | Page background |
| `--fg` | ⚪ Off-white `hsl(210 40% 98%)` | Body text |
| Font | ✍️ Plus Jakarta Sans | Weights 300–800 |
| Radius | 📐 `14px` | Cards and buttons |

---

## 🔒 Security Notes

- `config.py` is excluded via `.gitignore` — credentials are never pushed
- Both client-side and server-side form validation
- Duplicate email prevention on newsletter signups

---

*⚡ Built with Flask + MySQL + vanilla HTML, CSS & JS — no frontend frameworks used.*
