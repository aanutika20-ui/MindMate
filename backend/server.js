require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");
const sqlite3 = require("sqlite3").verbose();
const fetch = require("node-fetch");

const app = express();
const PORT = 5000;

// ---------- DATABASE ----------
const db = new sqlite3.Database("./MindMate.sqlite", err => {
  if (err) console.error("DB Error:", err);
  else console.log("✅ SQLite Connected");
});

app.use(cors());
app.use(bodyParser.json());

// ---------- REGISTER ----------
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users (username, password) VALUES (?,?)",
    [username, hashed],
    function (err) {
      if (err) return res.json({ success: false, message: "Username exists" });
      res.json({ success: true, message: "Account created!" });
    }
  );
});

// ---------- LOGIN ----------
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username=?", [username], async (err, user) => {
    if (!user) return res.json({ success: false, message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.json({ success: false, message: "Wrong password" });

    res.json({
      success: true,
      message: "Login success",
      userId: user.id,
      username: user.username
    });
  });
});

// ---------- ✅✅✅ WORKING GEMINI CHAT ----------
app.post("/chat", async (req, res) => {
  const { userId, message } = req.body;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!data.candidates) {
      console.error("🔴 FULL GEMINI ERROR:", data);
      return res.json({
        reply: "AI service unavailable",
        debug: data
      });
    }

    const reply = data.candidates[0].content.parts[0].text;

    // ✅ SAVE CHAT TO DATABASE
    db.run(
      "INSERT INTO chat_history (userId, userMessage, botReply) VALUES (?, ?, ?)",
      [userId, message, reply]
    );

    res.json({ reply });

  } catch (error) {
    console.error("🔴 REQUEST FAILED:", error.message);
    res.json({
      reply: "AI service unavailable",
      debug: error.message
    });
  }
});

// ---------- CHAT HISTORY ----------
app.get("/chat-history/:userId", (req, res) => {
  const { userId } = req.params;

  db.all(
    "SELECT * FROM chat_history WHERE userId=? ORDER BY id DESC",
    [userId],
    (err, rows) => {
      if (err) return res.json({ success: false });
      res.json({ success: true, history: rows });
    }
  );
});

// ---------- START SERVER ----------
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
