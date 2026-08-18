import mysql from "mysql2/promise";

const databaseUrl = process.env.DATABASE_URL || process.env.MYSQL_URL;

let connectionConfig;

if (databaseUrl) {
  const url = new URL(databaseUrl);

  connectionConfig = {
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    ssl: {
      rejectUnauthorized: false,
    },
  };
} else {
  connectionConfig = {
    host: process.env.DATABASE_HOST || process.env.DB_HOST,
    port: Number(process.env.DATABASE_PORT || process.env.DB_PORT || 3306),
    user: process.env.DATABASE_USER || process.env.DB_USER,
    password: process.env.DATABASE_PASSWORD || process.env.DB_PASSWORD,
    database: process.env.DATABASE_NAME || process.env.DB_NAME,
    ssl: {
      rejectUnauthorized: false,
    },
  };
}

const connection = mysql.createPool({
  ...connectionConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default connection;
