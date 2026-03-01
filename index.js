import express from 'express'
import pool from './db.js'

const app = express()
const port = 3333

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Server is working')
})

app.get('/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products')
    res.json(rows)
  } catch (error) {
    res.status(500).json({ error: 'Database error' })
  }
})

app.post('/products', async (req, res) => {
  const { name, price } = req.body

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Name and price required' })
  }

  try {
    await pool.query('INSERT INTO products (name, price) VALUES (?, ?)', [
      name,
      price,
    ])

    res.json({ message: 'Product added successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Insert failed' })
  }
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
