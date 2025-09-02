import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'school_management',
});

pool.getConnection()
  .then(conn => { console.log('MySQL connected'); conn.release(); })
  .catch(err => { console.error('MySQL connection error:', err); });

export default pool;
