const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'school_events',
});

async function updateUsers() {
  const connection = await pool.getConnection();
  try {
    // Delete existing users
    await connection.execute('DELETE FROM users');
    
    // Insert new users with correct password hashes
    await connection.execute(
      "INSERT INTO users (email, password, firstName, lastName, role) VALUES (?, ?, ?, ?, ?)",
      ['admin@school.com', '$2a$10$ZqTLQJCzGTl6UZL7XIVVk.X/2eNtPLj7BZ0j74i3O33G/hfFOTi7G', 'Admin', 'User', 'admin']
    );
    
    await connection.execute(
      "INSERT INTO users (email, password, firstName, lastName, role) VALUES (?, ?, ?, ?, ?)",
      ['student@school.com', '$2a$10$U9mjZ/q3bRIFJVQ83Pe6levtvpXeYMV.c1t46ULKG8ZXiHwrk3ILK', 'John', 'Student', 'student']
    );
    
    console.log('✓ Users updated successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error updating users:', error.message);
    process.exit(1);
  } finally {
    connection.release();
  }
}

updateUsers();
