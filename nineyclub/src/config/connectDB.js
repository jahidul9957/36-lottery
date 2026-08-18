import mysql from "mysql2/promise";

const connection = mysql.createPool({
  host: 'localhost',
  user: 'new',
  password: 'new',
  database: 'new',
});

export default connection;
