# MindMate

**MindMate** is a full-stack personal AI companion application that helps users track their moods, chat with an AI assistant, and manage their mental well-being. The project is built with **Node.js**, **Express**, **SQLite**, and a responsive **frontend** using HTML, CSS, and JavaScript.

---

## 🏆 Key Features

- **User Authentication:** Secure registration and login using hashed passwords (bcrypt).
- **Mood Tracking:** Users can log daily moods, which are saved in the database.
- **AI Chatbot:** Users can chat with an AI-powered companion (Google Gemini API integration).
- **Chat History:** All conversations are stored in SQLite and can be retrieved anytime.
- **Professional UI:** Responsive design with dashboard, themed cards, navigation, and user-friendly interface.

---

## 🗂️ Project Structure

MindMate/
│
├─ backend/
│ ├─ server.js # Node.js + Express backend
│ ├─ MindMate.sqlite # SQLite database
│
├─ frontend/
│ ├─ index.html # Main chat page
│ ├─ login.html # Login page
│ ├─ register.html # Registration page
│ ├─ dashboard.html # Dashboard overview
│ ├─ mood.html # Mood tracker page
│ ├─ style.css # Frontend styling
│ └─ app.js # Frontend JS logic (fetch requests & chat handling)
│
└─ README.md # Project documentation

yaml
Copy code

---

## 🛠️ Technologies Used

- **Backend:** Node.js, Express.js, bcrypt, SQLite3
- **Frontend:** HTML, CSS, JavaScript
- **AI:** Google Generative AI (Gemini API)
- **Utilities:** CORS, body-parser

---

## 🚀 Installation & Usage

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/MindMate.git
cd MindMate/backend
Install dependencies:

bash
Copy code
npm install
Set up environment variables
Create a .env file in the backend/ folder with:

ini
Copy code
GEMINI_API_KEY=YOUR_GOOGLE_API_KEY
Note: The AI API requires billing-enabled Google Cloud project. The application works even if the API key is not active, with chat stored locally.

Run the server:

bash
Copy code
node server.js
Open the frontend
Open frontend/index.html in your browser to start using MindMate.

📝 Features Demo
Registration & Login: Users can securely create accounts and log in.

Mood Tracking: Log your mood daily; data is saved in SQLite.

AI Chat: Chat with MindMate; responses are stored in the database.

Chat History: View previous conversations in chronological order.

If the Google AI API key is not enabled, MindMate will display “AI service unavailable” but other features remain fully functional.

📂 Database Schema
Users Table

Column	Type	Description
id	INTEGER	Primary Key
username	TEXT	Unique username
password	TEXT	Hashed password

Moods Table

Column	Type	Description
id	INTEGER	Primary Key
userId	INTEGER	Foreign Key
mood	TEXT	Mood description
createdAt	TEXT	Timestamp

Chat History Table

Column	Type	Description
id	INTEGER	Primary Key
userId	INTEGER	Foreign Key
userMessage	TEXT	User input
botReply	TEXT	AI response
createdAt	TEXT	Timestamp

🎨 UI & Design
Modern, responsive design with navigation bar, dashboard, and card components.

Professional color schemes: blue, purple gradients, dark mode ready.

Dynamic chat interface with scrollable history and input field.

⚠️ Known Limitations
AI chat requires a valid Google Gemini API key. Without it, AI responses will be unavailable.

Ensure all frontend HTML files are in the same directory for navigation links to work correctly.

💼 Potential Improvements
Add AI fallback or local response generation for offline mode.

Implement user profile customization and mood analytics.

Enable real-time chat with WebSockets for live AI interaction.

📌 License
This project is for educational purposes and assignment submission. All code is original.
