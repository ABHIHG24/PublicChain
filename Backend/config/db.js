const mysql = require("mysql2/promise");
require("dotenv").config();

const DB_CONFIG = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "publicchain",
  waitForConnections: true,
  connectionLimit: 10,
};

let pool;

async function init() {
  if (pool) return pool;
  pool = mysql.createPool(DB_CONFIG);
  // ensure users table exists
  await pool.query(
    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NULL,
      username VARCHAR(128) NULL UNIQUE,
      verified TINYINT(1) NOT NULL DEFAULT 0,
      role VARCHAR(32) NOT NULL DEFAULT 'department',
      department_name VARCHAR(255),
      department_type VARCHAR(128),
      state VARCHAR(128),
      district VARCHAR(128),
      contact_number VARCHAR(64),
      head_name VARCHAR(255),
      address TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`
  );
  // ensure role column exists for older schemas
  try {
    // try to add role/other columns if they're missing; ignore errors if they already exist
    await pool.query(
      "ALTER TABLE users ADD COLUMN role VARCHAR(32) NOT NULL DEFAULT 'department';"
    );
    await pool.query("ALTER TABLE users ADD COLUMN username VARCHAR(128) NULL UNIQUE;");
    await pool.query("ALTER TABLE users ADD COLUMN verified TINYINT(1) NOT NULL DEFAULT 0;");
    // department specific cols (in case table was created earlier without them)
    await pool.query("ALTER TABLE users ADD COLUMN department_name VARCHAR(255);");
    await pool.query("ALTER TABLE users ADD COLUMN department_type VARCHAR(128);");
    await pool.query("ALTER TABLE users ADD COLUMN state VARCHAR(128);");
    await pool.query("ALTER TABLE users ADD COLUMN district VARCHAR(128);");
    await pool.query("ALTER TABLE users ADD COLUMN contact_number VARCHAR(64);");
    await pool.query("ALTER TABLE users ADD COLUMN head_name VARCHAR(255);");
    await pool.query("ALTER TABLE users ADD COLUMN address TEXT;");
    // make password column nullable if it's currently NOT NULL (best-effort)
    try {
      await pool.query("ALTER TABLE users MODIFY COLUMN password VARCHAR(255) NULL;");
    } catch (e) {
      // ignore
    }
  } catch (err) {
    // ignore errors (column may already exist or DB doesn't support ALTER in this context)
  }
  return pool;
}

module.exports = {
  init,
};
