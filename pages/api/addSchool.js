import pool from '../../lib/db';
import { promises as fs } from 'fs';
import path from 'path';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, address, city, state, contact, email_id, image } = req.body;

    if (!name || !address || !city || !state || !contact || !email_id) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let imagePath = '';
    if (image) {
      const folder = path.join(process.cwd(), 'public/schoolImages');
      await fs.mkdir(folder, { recursive: true });
      const fileName = `${Date.now()}.jpg`;
      const filePath = path.join(folder, fileName);
      const buffer = Buffer.from(image, 'base64');
      await fs.writeFile(filePath, buffer);
      imagePath = `/schoolImages/${fileName}`;
    }

    const [result] = await pool.query(
      'INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, address, city, state, contact, imagePath, email_id]
    );

    res.status(200).json({ message: 'School added successfully', id: result.insertId });
  } catch (err) {
    console.error('API Error:', err);
    res.status(500).json({ message: 'Error adding school', error: err.message });
  }
}
