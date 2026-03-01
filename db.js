import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: 'Gopp1504++',
  database: 'product_db',
  port: 3306,
})

export default pool
