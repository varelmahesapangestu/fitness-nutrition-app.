const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "fitnessdb",
});

db.connect((err) => {
  if (err) {
    console.log("Koneksi gagal:", err.message);
  } else {
    console.log("MySQL terkoneksi!");
  }
});

module.exports = db;
