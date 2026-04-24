const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "Viswa@2005",
  database: process.env.DB_NAME || "skillAcademy"
});

db.connect((err) => {
  if (err) {
    console.error("[DB] connection failed:", err.code || err.message || err);
    console.error("[DB] verify environment variables and MySQL user access.");
    return;
  }
  console.log("[DB] connected successfully");
});

module.exports = db;