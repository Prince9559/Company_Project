const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "tutorarc",
});

app.post("/create-session", (req, res) => {
  const unique_id = uuidv4();
  const userurl = `http://localhost:3000/session/${unique_id}`;
  const type = "admin";

  const sql = "INSERT INTO live_sessions (type, unique_id, userurl) VALUES (?, ?, ?)";

  db.query(sql, [type, unique_id, userurl], (err, data) => {
    if (err) return res.json({ error: err });

    return res.json({
      message: "Session created",
      unique_id,
      userurl,
    });
  });
});

app.get("/session/:unique_id", (req, res) => {
  const unique_id = req.params.unique_id;

  const sql = "SELECT * FROM live_sessions WHERE unique_id = ?";
  db.query(sql, [unique_id], (err, data) => {
    if (err) return res.json({ error: err });

    return res.json(data[0]);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
