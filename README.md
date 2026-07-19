# 🤖 AI Interview Preparation - MERN + Google Gemini

An AI-powered interview preparation platform built with the **MERN Stack** and **Google Gemini AI**. Users can upload their resume, provide a target job description, and receive a personalized interview report with AI-generated technical and behavioral interview questions, resume analysis, and improvement suggestions.

---

## ✨ Features

- 📄 Upload Resume (PDF)
- 🧠 AI Resume Analysis using Google Gemini
- 💼 Job Description Matching
- 📊 Resume Match Score
- 💻 AI-Generated Technical Interview Questions
- 🗣️ AI-Generated Behavioral Interview Questions
- 📈 Resume Strengths & Weakness Analysis
- 📌 Personalized Improvement Suggestions
- 📥 Generate Optimized Resume PDF
- 🔐 Secure JWT Authentication
- 📱 Responsive UI with Tailwind CSS

---

## 🛠 Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- pdf-parse

### AI

- Google Gemini API
- Zod

---

## 📂 Project Structure

```text
AI-Interview-Prep-MERN/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── Frontend/
    ├── public/
    ├── src/
    │   ├── features/
    │   │   ├── auth/
    │   │   └── interview/
    │   ├── App.jsx
    │   ├── app.routes.jsx
    │   └── main.jsx
    └── package.json
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/tushar999000/ai-interview-prep-mern.git
```

### Install Dependencies

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key
```

---

## ▶️ Run the Project

Start Backend

```bash
cd Backend
npm run dev
```

Start Frontend

```bash
cd Frontend
npm run dev
```

---

## 📸 Screenshots

### 🔐 Login Page

<img width="1792" height="889" alt="Screenshot 2026-07-19 202147" src="https://github.com/user-attachments/assets/89dd00ef-3009-405b-9863-bc14fec9940a" />

---

### 📝 Register Page

<img width="1711" height="863" alt="Screenshot 2026-07-19 202156" src="https://github.com/user-attachments/assets/5d038c0a-4a44-4e83-b957-c380ff421946" />

---

### 🏠 Home Page

<img width="1712" height="909" alt="Screenshot 2026-07-19 202230" src="https://github.com/user-attachments/assets/49a8a845-181b-4086-a774-5de9390a68d7" />


---

### 📊 Interview Report

<img width="1850" height="924" alt="Screenshot 2026-07-19 202351" src="https://github.com/user-attachments/assets/63493dce-3336-4c19-ac4c-cd773a3b053d" />


---

## 👨‍💻 Author

**Tushar Chauhan**

GitHub: https://github.com/tushar999000

LinkedIn: https://linkedin.com/in/tushar-chauhan-177149361
