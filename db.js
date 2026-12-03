/**
* db.js
* Connects to the SQLite database (pets.db) and creates the pets table.
* Author: Your Name Date: dd/mm/yyyy
*/
// Import the better-sqlite3 package so we can use SQLite
const Database = require('better-sqlite3');
// Open (or create) the database file called pets.db
const db = new Database('pets.db');
// Create the pets table only if it does not exist yet
db.exec(`
    CREATE TABLE IF NOT EXISTS pets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    age INTEGER NOT NULL,
    price REAL NOT NULL,
    available INTEGER NOT NULL DEFAULT 1
)
`);
// Count how many pets are in the table
const count = db.prepare('SELECT COUNT(*) AS total FROM pets').get();
// If the table is empty, add two test pets so we can see data straight away
if (count.total === 0) {
    const insert = db.prepare('INSERT INTO pets (name, species, age, price, available) VALUES (?, ?, ?,?, ?)');
    insert.run('Bella', 'Dog', 2, 150, 1);
    insert.run('Milo', 'Cat', 1, 80, 1);
}

// Share the database connection with other files (server.js)
module.exports = db;