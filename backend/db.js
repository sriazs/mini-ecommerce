import mysql from 'mysql2';

function connectWithRetry() {
    const db = mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'honey', // fixed key
        database: process.env.DB_NAME || 'projectTest'
    });

    db.connect(err => {
        if (err) {
            console.log('Cannot connect to MySQL, retrying in 5 seconds...', err.message);
            setTimeout(connectWithRetry, 5000); // retry after 5 sec
        } else {
            console.log('Connected to MySQL');
        }
    });

    return db;
}

const db = connectWithRetry();

export default db;
