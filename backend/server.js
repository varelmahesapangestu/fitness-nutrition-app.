const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
const SECRET = "nutrifit_secret";

app.use(cors());
app.use(express.json());

// Auth middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token tidak ada" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Token tidak valid" });
  }
};

// Register
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hash],
    (err) => {
      if (err) return res.status(400).json({ message: "Email sudah dipakai" });
      res.json({ message: "Register berhasil" });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, rows) => {
    if (err || rows.length === 0) return res.status(400).json({ message: "User tidak ditemukan" });
    const valid = await bcrypt.compare(password, rows[0].password);
    if (!valid) return res.status(400).json({ message: "Password salah" });
    const token = jwt.sign({ id: rows[0].id, name: rows[0].name }, SECRET);
    res.json({ token, name: rows[0].name });
  });
});

// Get nutrition
app.get("/nutrition", auth, (req, res) => {
  db.query("SELECT * FROM nutrition WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id], (err, rows) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json(rows);
    }
  );
});

// Add nutrition
app.post("/nutrition", auth, (req, res) => {
  const { food_name, calories, protein, carbs, fat } = req.body;
  db.query("INSERT INTO nutrition (user_id, food_name, calories, protein, carbs, fat) VALUES (?, ?, ?, ?, ?, ?)",
    [req.user.id, food_name, calories, protein, carbs, fat],
    (err) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json({ message: "Nutrisi ditambahkan" });
    }
  );
});

// Get activities
app.get("/activities", auth, (req, res) => {
  db.query("SELECT * FROM activities WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id], (err, rows) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json(rows);
    }
  );
});

// Add activity
app.post("/activities", auth, (req, res) => {
  const { activity_name, duration, calories_burned } = req.body;
  db.query("INSERT INTO activities (user_id, activity_name, duration, calories_burned) VALUES (?, ?, ?, ?)",
    [req.user.id, activity_name, duration, calories_burned],
    (err) => {
      if (err) return res.status(500).json({ message: "Error" });
      res.json({ message: "Aktivitas ditambahkan" });
    }
  );
});

app.listen(3001, () => console.log("Server berjalan di port 3001"));
