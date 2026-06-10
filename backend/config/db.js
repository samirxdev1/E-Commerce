const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Read CA certificate for SSL
const caCertPath = path.join(__dirname, 'certs', 'ca.pem');
const caExists = fs.existsSync(caCertPath);
const sslOptions = caExists ? {
    ca: fs.readFileSync(caCertPath, 'utf8')
} : undefined;

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'mysql-16e1b2f6-mansurisamir493-054a.d.aivencloud.com',
    user: process.env.DB_USER || 'avnadmin',
    password: process.env.DB_PASSWORD || 'AVNS_7lw_0A61wCwjYKlfLyz',
    database: process.env.DB_NAME || 'ecom_db',
    port: process.env.DB_PORT || 14411,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelayMs: 0,
    ...(sslOptions && { ssl: sslOptions })
});

// Test the database connection on startup
pool.getConnection()
    .then((connection) => {
        console.log('✓ MySQL Database connection established successfully');
        connection.release();
    })
    .catch((err) => {
        console.error('✗ MySQL Database connection failed:', err.message);
    });

// Handle pool errors
pool.on('error', (err) => {
    console.error('MySQL Pool Error:', err.message);
});

module.exports = pool;