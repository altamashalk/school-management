import pool from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const [rows] = await pool.query('SELECT * FROM schools ORDER BY id DESC');
    res.status(200).json(rows);
  } catch (err) {
    console.error('API Error:', err);
    res.status(500).json({ message: 'Error fetching schools', error: err.message });
  }
}
