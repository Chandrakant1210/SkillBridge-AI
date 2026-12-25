# 🚀 SkillBridge AI

### AI-Powered Skill Gap Analysis & Personalized Microlearning Platform

SkillBridge AI is an intelligent learning platform designed to bridge the gap between academic knowledge and industry-required skills. It helps students identify skill gaps, discover relevant learning opportunities, and improve their knowledge through personalized microlearning.

---

## 🎯 Problem Statement

Many students struggle to identify the skills required for their desired careers. Traditional learning platforms often provide lengthy, generic courses without considering individual learning requirements.

SkillBridge AI aims to solve this problem by combining artificial intelligence, skill analysis, and personalized learning in a single platform.

## 💡 Key Features

- **AI-Powered Skill Extraction** — Extract relevant skills using Python-based processing.
- **Skill Gap Analysis** — Identify missing skills and areas for improvement.
- **Personalized Learning** — Support targeted learning based on individual skill requirements.
- **Microlearning Modules** — Learn through short and focused lessons.
- **Lecture Upload** — Upload educational lectures for processing.
- **Interactive Quizzes** — Evaluate knowledge through assessments.
- **Learning Dashboard** — Access learning activities and track progress.
- **User Authentication** — Secure registration and login using JWT and bcrypt.
- **User Profile** — Manage personal learning information.
- **Responsive Interface** — Simple and user-friendly web experience.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Artificial Intelligence | Python |
| Authentication | JWT, bcrypt |
| API Architecture | REST API |
| Environment Configuration | dotenv |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
                User
                  │
                  ▼
         Frontend Interface
       HTML / CSS / JavaScript
                  │
                  ▼
             REST APIs
         Node.js / Express.js
              │       │
              ▼       ▼
          MongoDB    Python
          Database   AI Module
```

## 📂 Project Structure

```text
SkillBridge-AI/
│
├── ai/
│   └── skill_extractor.py
│
├── backend/
│   ├── models/
│   │   ├── Lecture.js
│   │   ├── Lesson.js
│   │   └── User.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── dashboard.html
│   ├── login.html
│   ├── signup.html
│   ├── lessons.html
│   ├── lesson.html
│   ├── quiz.html
│   ├── quiz-result.html
│   ├── skill-result.html
│   ├── upload-lecture.html
│   └── profile.html
│
├── read/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js and npm
- Python 3
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Chandrakant1210/SkillBridge-AI.git
cd SkillBridge-AI
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
JWT_SECRET=your_secure_random_secret
MONGO_URI=mongodb://127.0.0.1:27017/microskill
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Never commit your actual `.env` file to GitHub.

### 4. Start MongoDB

Ensure your local MongoDB service is running before starting the backend.

### 5. Start the Backend

```bash
node server.js
```

Backend URL:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open a new terminal from the project root:

```bash
cd frontend
python -m http.server 5500
```

Open the following URL in your browser:

```text
http://localhost:5500
```

### 7. AI Module

The Python-based skill extraction module is available inside the `ai/` directory. Install the required Python dependencies according to the module's imports before using its functionality.

## 🔐 Security Features

- JWT-based authentication
- Password hashing using bcrypt
- Environment-based secret management
- Sensitive files excluded using `.gitignore`

## 🎓 Use Cases

- College students preparing for placements
- Fresh graduates identifying industry skill gaps
- Students exploring new career opportunities
- Educational institutions supporting personalized learning
- Individuals looking to improve their technical skills

## 🔮 Future Enhancements

- Resume-based skill gap analysis
- AI-generated personalized learning roadmaps
- Intelligent job recommendations
- AI-powered quiz generation
- Lecture transcription and summarization
- Advanced learning analytics
- Gamification and achievement badges
- Cloud deployment
- Multilingual learning support

## 📌 Project Status

🚧 Active Development — Prototype Stage

The project is being developed to explore AI-driven skill assessment, personalized education, and career readiness.

## 🤝 Contributing

Contributions, suggestions, and feature requests are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

## 👨‍💻 Developer

**Chandrakant Kumar**

B.Tech — Computer Science and Engineering  
Usha Martin University, Ranchi

GitHub: [Chandrakant1210](https://github.com/Chandrakant1210)

---

### 🌟 Project Vision

*Bridging the gap between education, skills, and employment through artificial intelligence.*

If you find this project useful, consider giving the repository a ⭐.
