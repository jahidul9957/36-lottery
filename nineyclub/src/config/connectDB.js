import mysql from "mysql2/promise";

const connection = mysql.createPool({
  host: process.env.DATABASE_HOST || process.env.DB_HOST,
  port: Number(process.env.DATABASE_PORT || process.env.DB_PORT || 3306),
  user: process.env.DATABASE_USER || process.env.DB_USER,
  password: process.env.DATABASE_PASSWORD || process.env.DB_PASSWORD,
  database: process.env.DATABASE_NAME || process.env.DB_NAME,

  ssl: {
    rejectUnauthorized: false
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default connection;
