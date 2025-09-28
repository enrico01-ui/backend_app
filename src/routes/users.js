import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';

const router = express.Router();

router.get("/", (req, res) => {
  res.send("this is user route");
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  try {
    // better-sqlite3 get() itu synchronous, tidak perlu await
    const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username);

    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('JWT secret not set');
      return res.sendStatus(500);
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      secret,
      { expiresIn: '24h' }
    );

    return res.json({ token }); // return supaya fungsi berhenti setelah mengirim response
  } catch (err) {
    console.error(err);
    return res.sendStatus(500);
  }
});

router.post("/register", (req, res) => {
  const { username, password } = req.body;

  try {
    // optional: cek apakah username sudah ada
    const existing = db.prepare("SELECT id FROM users WHERE username = ?").get(username);
    if (existing) {
      return res.status(409).json({ message: "Username already taken" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10); // gunakan 10 rounds
    const stmt = db.prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    const info = stmt.run(username, hashedPassword);

    // masukkan sample todo sebelum mengirim response
    const todoStmt = db.prepare("INSERT INTO todos (userId, task, completed) VALUES (?, ?, ?)");
    todoStmt.run(info.lastInsertRowid, "Sample Task", 0);

    return res.status(201).json({ id: info.lastInsertRowid, username });
  } catch (err) {
    console.error(err);
    return res.sendStatus(500);
  }
});

export default router;
