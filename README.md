
🚀 PrepGuide – AI-Powered Interview Preparation Platform

Prepare Smarter. Practice Better. Get Hired Faster.

PrepGuide is an AI-powered interview preparation platform designed to help students and job seekers prepare for technical interviews, improve their resumes, and build personalized learning roadmaps.

Built using the MERN Stack, LangChain, and LangGraph, PrepGuide combines modern web technologies with AI-powered workflows to deliver an intelligent and personalized interview preparation experience.

Instead of switching between multiple platforms for resume building, interview practice, and learning roadmaps, PrepGuide brings everything together in one place.

🌟 Key Features

1. 🤖 AI-Powered Mock Interview

Practice technical interviews with an AI interviewer.

Generate interview questions based on your skills and experience.

Experience structured, multi-step AI interview workflows.

Improve interview readiness through AI-driven interactions.

2. 📄 AI Resume Analyzer & ATS Scorer

Upload your resume and receive an AI-powered analysis.

Extract important information, including:

Personal Information

Professional Summary

Technical Skills

Projects

Education

Work Experience

Evaluate resume compatibility using an ATS score.

Identify missing skills and improvement areas.

Receive actionable recommendations to improve your resume.

3. ✍️ AI Resume Builder

Create professional resumes with AI assistance.

Generate and improve resume content.

Organize professional experience, education, projects, and skills.

Build job-ready resumes.

4. 🗺️ Personalized Learning Roadmap

Generate customized learning roadmaps.

Identify skills required for specific career roles.

Follow structured learning paths.

Get AI-generated recommendations for skill development.

5. 🔐 Secure Authentication

Firebase Authentication.

Google Sign-In integration.

Token-based authentication.

Protected routes and authenticated API requests.

6. ⚡ Performance & Scalability

Microservices-based backend architecture.

Redis integration for caching and session management.

RESTful API communication.

Docker-based containerization support.

🛠️ Tech Stack

Category

Technologies

Frontend

React.js, JavaScript, Material UI

State Management

Redux Toolkit

Backend

Node.js, Express.js

Database

MongoDB

AI Integration

LangChain, LangGraph

AI/LLM

Large Language Models (LLMs)

Authentication

Firebase Authentication

Caching

Redis

API Communication

REST APIs, Axios

Architecture

Microservices

Containerization

Docker

Version Control

Git, GitHub

🏗️ System Architecture

PrepGuide follows a microservices-based architecture to separate authentication and resume-related functionalities.

                  CLIENT
                    |
                    |
             React Frontend
                    |
                    |
              API Gateway
               Port 8000
                    |
          +---------+---------+
          |                   |
          |                   |
     Auth Service       Resume Service
      Port 8001           Port 8002
          |                   |
          |                   |
       MongoDB             MongoDB
          |
          |
      Firebase
     
          Redis
    (Caching & Sessions)

Backend Services

1. API Gateway

Acts as the central entry point for frontend requests.

Routes requests to the appropriate backend services.

Handles authentication middleware and request forwarding.

2. Authentication Service

Handles user authentication.

Integrates Firebase authentication.

Validates authentication tokens.

Manages user-related operations.

3. Resume Service

Handles resume-related operations.

Supports resume analysis and scoring.

Integrates AI-powered resume processing.

4. Redis

Supports caching and session management.

Helps improve application performance.

📂 Project Structure

PrepGuide/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   ├── utils/
│   └── vite.config.js
│
├── backend/
│   ├── gateway/
│   ├── auth-service/
│   └── resume-service/
│
├── README.md
└── .gitignore

Note: The structure above represents the high-level organization. Individual folders may contain additional modules and configuration files.

⚙️ Installation & Setup

Follow these steps to run PrepGuide locally.

Prerequisites

Make sure you have installed:

Node.js

npm

MongoDB

Redis

Git

1. Clone the Repository

git clone https://github.com/Thepradip-sj/Prep-Guide.git

cd Prep-Guide

2. Install Frontend Dependencies

cd frontend

npm install

3. Install Backend Dependencies

Navigate to each backend service directory and install dependencies.

For example:

cd backend/gateway
npm install

Repeat for the authentication and resume services.

4. Configure Environment Variables

Create .env files in the respective service directories.

Configure the required environment variables, including:

PORT=8000

AUTH_SERVICE_URL=http://localhost:8001

RESUME_SERVICE_URL=http://localhost:8002

For the authentication service, configure your MongoDB connection and Firebase credentials.

For the resume service, configure database credentials and the required AI API keys.

Important: Never commit actual API keys, database credentials, Firebase private keys, or other sensitive information to GitHub.

5. Start Backend Services

Start each backend service in a separate terminal.

Start the authentication service:

cd backend/auth-service
npm run dev

Start the resume service:

cd backend/resume-service
npm run dev

Start the API Gateway:

cd backend/gateway
npm run dev

6. Start the Frontend

cd frontend

npm run dev

Open your browser and visit:

http://localhost:5173

🧠 AI Implementation

One of the core aspects of PrepGuide is its integration of LangChain and LangGraph.

LangChain

Facilitates interaction with Large Language Models.

Helps structure prompts and AI-powered processing.

Supports AI-based resume analysis and content generation.

LangGraph

Enables structured, multi-step AI workflows.

Helps manage different stages of AI processing.

Supports more organized and controlled AI interactions.

By combining these technologies, PrepGuide provides more structured AI-powered experiences rather than relying on isolated LLM prompts.

🎯 Project Objectives

Make interview preparation more accessible.

Help candidates create ATS-friendly resumes.

Provide personalized career development roadmaps.

Improve technical interview readiness.

Integrate AI into practical career development workflows.

🔮 Future Enhancements

Real-time voice-based AI mock interviews.

Advanced resume-job description matching.

More detailed interview performance analytics.

Personalized DSA and coding practice recommendations.

Interview progress tracking.

Cloud deployment and improved scalability.

👨‍💻 Developer

Pradip Adhikary

B.Tech Computer Science and Business Systems Student

Techno Main Salt Lake

Areas of Interest:

Full Stack Development

Artificial Intelligence

Generative AI

Backend Engineering

System Design

Connect With Me

GitHub: Thepradip-sj

LinkedIn: Add your LinkedIn profile here.

⭐ Support

If you find PrepGuide interesting or useful, consider giving this repository a ⭐ on GitHub.

Your support motivates further development!

Built with ❤️ by Pradip Adhikary
**Prepare Smarter. Practice Better. Get Hired Faster.**

PrepGuide is an AI-powered interview preparation platform designed to help students and job seekers prepare for technical interviews, improve their resumes, and build personalized learning roadmaps.

Built using the **MERN Stack, LangChain, and LangGraph**, PrepGuide combines modern web technologies with AI-powered workflows to deliver an intelligent and personalized interview preparation experience.

Instead of switching between multiple platforms for resume building, interview practice, and learning roadmaps, PrepGuide brings everything together in one place.

---

## 🌟 Key Features

### 1. 🤖 AI-Powered Mock Interview
- Practice technical interviews with an AI interviewer.
- Generate interview questions based on your skills and experience.
- Experience structured, multi-step AI interview workflows.
- Improve interview readiness through AI-driven interactions.

### 2. 📄 AI Resume Analyzer & ATS Scorer
- Upload your resume and receive an AI-powered analysis.
- Extract important information, including:
  - Personal Information
  - Professional Summary
  - Technical Skills
  - Projects
  - Education
  - Work Experience
- Evaluate resume compatibility using an ATS score.
- Identify missing skills and improvement areas.
- Receive actionable recommendations to improve your resume.

### 3. ✍️ AI Resume Builder
- Create professional resumes with AI assistance.
- Generate and improve resume content.
- Organize professional experience, education, projects, and skills.
- Build job-ready resumes.

### 4. 🗺️ Personalized Learning Roadmap
- Generate customized learning roadmaps.
- Identify skills required for specific career roles.
- Follow structured learning paths.
- Get AI-generated recommendations for skill development.

### 5. 🔐 Secure Authentication
- Firebase Authentication.
- Google Sign-In integration.
- Token-based authentication.
- Protected routes and authenticated API requests.

### 6. ⚡ Performance & Scalability
- Microservices-based backend architecture.
- Redis integration for caching and session management.
- RESTful API communication.
- Docker-based containerization support.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Material UI |
| State Management | Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Integration | LangChain, LangGraph |
| AI/LLM | Large Language Models (LLMs) |
| Authentication | Firebase Authentication |
| Caching | Redis |
| API Communication | REST APIs, Axios |
| Architecture | Microservices |
| Containerization | Docker |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

PrepGuide follows a microservices-based architecture to separate authentication and resume-related functionalities.

```text
                  CLIENT
                    |
                    |
             React Frontend
                    |
                    |
              API Gateway
               Port 8000
                    |
          +---------+---------+
          |                   |
          |                   |
     Auth Service       Resume Service
      Port 8001           Port 8002
          |                   |
          |                   |
       MongoDB             MongoDB
          |
          |
      Firebase
     
          Redis
    (Caching & Sessions)
```

### Backend Services

**1. API Gateway**
- Acts as the central entry point for frontend requests.
- Routes requests to the appropriate backend services.
- Handles authentication middleware and request forwarding.

**2. Authentication Service**
- Handles user authentication.
- Integrates Firebase authentication.
- Validates authentication tokens.
- Manages user-related operations.

**3. Resume Service**
- Handles resume-related operations.
- Supports resume analysis and scoring.
- Integrates AI-powered resume processing.

**4. Redis**
- Supports caching and session management.
- Helps improve application performance.

---

## 📂 Project Structure

```text
PrepGuide/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   ├── utils/
│   └── vite.config.js
│
├── backend/
│   ├── gateway/
│   ├── auth-service/
│   └── resume-service/
│
├── README.md
└── .gitignore
```

*Note: The structure above represents the high-level organization. Individual folders may contain additional modules and configuration files.*

---

## ⚙️ Installation & Setup

Follow these steps to run PrepGuide locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Redis
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Thepradip-sj/Prep-Guide.git

cd Prep-Guide
```

### 2. Install Frontend Dependencies

```bash
cd frontend

npm install
```

### 3. Install Backend Dependencies

Navigate to each backend service directory and install dependencies.

For example:

```bash
cd backend/gateway
npm install
```

Repeat for the authentication and resume services.

### 4. Configure Environment Variables

Create `.env` files in the respective service directories.

Configure the required environment variables, including:

```env
PORT=8000

AUTH_SERVICE_URL=http://localhost:8001

RESUME_SERVICE_URL=http://localhost:8002
```

For the authentication service, configure your MongoDB connection and Firebase credentials.

For the resume service, configure database credentials and the required AI API keys.

**Important:** Never commit actual API keys, database credentials, Firebase private keys, or other sensitive information to GitHub.

### 5. Start Backend Services

Start each backend service in a separate terminal.

Start the authentication service:

```bash
cd backend/auth-service
npm run dev
```

Start the resume service:

```bash
cd backend/resume-service
npm run dev
```

Start the API Gateway:

```bash
cd backend/gateway
npm run dev
```

### 6. Start the Frontend

```bash
cd frontend

npm run dev
```

Open your browser and visit:

```text
http://localhost:5173
```

---

## 🧠 AI Implementation

One of the core aspects of PrepGuide is its integration of LangChain and LangGraph.

**LangChain**
- Facilitates interaction with Large Language Models.
- Helps structure prompts and AI-powered processing.
- Supports AI-based resume analysis and content generation.

**LangGraph**
- Enables structured, multi-step AI workflows.
- Helps manage different stages of AI processing.
- Supports more organized and controlled AI interactions.

By combining these technologies, PrepGuide provides more structured AI-powered experiences rather than relying on isolated LLM prompts.

---

## 🎯 Project Objectives

- Make interview preparation more accessible.
- Help candidates create ATS-friendly resumes.
- Provide personalized career development roadmaps.
- Improve technical interview readiness.
- Integrate AI into practical career development workflows.

---

## 🔮 Future Enhancements

- Real-time voice-based AI mock interviews.
- Advanced resume-job description matching.
- More detailed interview performance analytics.
- Personalized DSA and coding practice recommendations.
- Interview progress tracking.
- Cloud deployment and improved scalability.

---

## 👨‍💻 Developer

**Pradip Adhikary**

B.Tech Computer Science and Business Systems Student

Techno Main Salt Lake

**Areas of Interest:**
- Full Stack Development
- Artificial Intelligence
- Generative AI
- Backend Engineering
- System Design

### Connect With Me

- GitHub: [Thepradip-sj](https://github.com/Thepradip-sj)
- LinkedIn: Add your LinkedIn profile here.

---

## ⭐ Support

If you find PrepGuide interesting or useful, consider giving this repository a ⭐ on GitHub.

Your support motivates further development!

---

**Built with ❤️ by Pradip Adhikary**
 
 
