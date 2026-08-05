const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- DATABASE (In-Memory Data Storage) ---
// Temporary DB array that acts like a Database for testing
let feedbackDatabase = [
  {
    id: "1",
    studentName: "Afrin",
    comment: "Food quality is good today!",
    createdAt: new Date()
  }
];

let menuData = {
  breakfast: ["Idli", "Sambar", "Filter Coffee"],
  lunch: ["Rice", "Paneer Butter Masala", "Curd"],
  snacks: ["Samosa", "Tea"],
  dinner: ["Chapati", "Dal Tadka"]
};

// --- API ENDPOINTS ---

// 1. Get Today's Menu
app.get('/api/menu', (req, res) => {
  res.json({ success: true, data: menuData });
});

// 2. Submit Feedback (Saves to DB)
app.post('/api/feedback', (req, res) => {
  const { studentName, comment } = req.body;

  if (!comment) {
    return res.status(400).json({ success: false, message: "Comment requirement miss aagudhu!" });
  }

  const newFeedback = {
    id: Date.now().toString(),
    studentName: studentName || "Anonymous",
    comment: comment,
    createdAt: new Date()
  };

  feedbackDatabase.push(newFeedback);
  res.status(201).json({ success: true, message: "Feedback Database-la save aayiduchu! 🎉", data: newFeedback });
});

// 3. Get All Feedbacks from DB
app.get('/api/feedback', (req, res) => {
  res.json({ success: true, count: feedbackDatabase.length, data: feedbackDatabase });
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`CompliEat Backend API running on http://localhost:${PORT}`);
  console.log(`Database connected ready! 🍃`);
});