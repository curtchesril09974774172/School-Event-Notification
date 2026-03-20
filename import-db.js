const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function importDatabase() {
  try {
    // Read SQL file
    const sqlFile = path.join(__dirname, 'database_setup.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');

    // Create connection
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      multipleStatements: true,
    });

    console.log('✓ Connected to MySQL');

    // Execute SQL
    await connection.query(sql);
    console.log('✓ Database imported successfully!');

    // Verify tables
    const [tables] = await connection.query(
      'SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = "school_events"'
    );
    console.log(`✓ Created ${tables.length} tables`);

    await connection.end();
    return true;
  } catch (error) {
    if (error.code === 'ER_BAD_DB_ERROR' || error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('❌ Database import failed:', error.message);
      console.error('\nFix: Make sure WAMP/MySQL is running and accessible at localhost:3306');
      return false;
    }
    throw error;
  }
}

importDatabase()
  .then((success) => {
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });
