const mysql = require('mysql2');

let pool = mysql.createPool({
    // From environment variables (docker-compose.yml); defaults keep the old local setup working
    host:		process.env.DB_HOST     || 'localhost',
    user:		process.env.DB_USER     || 'root',
    password:	process.env.DB_PASSWORD ?? '',
    database:	process.env.DB_NAME     || 'blood_pressure_db',
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 10, // max idle connections, the default value is the same as `connectionLimit`
    idleTimeout: 60000, // idle connections timeout, in milliseconds, the default value 60000
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
})

module.exports = {
    pool:pool
};