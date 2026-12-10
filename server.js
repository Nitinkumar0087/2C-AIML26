const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Temporary student data
let students = [
  { id: 1, name: "Naman", course: "Aiml" },
  { id: 2, name: "Nitin", course: "Elce" },
  { id: 3, name: "Manan", course: "CSE" }
];

// 1. GET - Fetch all students
app.get('/students', (req, res) => {
  res.json(students);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});