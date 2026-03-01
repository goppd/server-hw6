import pool from './db.js'

async function setup() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL
      )
    `)
    console.log('Table created successfully')
    process.exit()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

setup()
