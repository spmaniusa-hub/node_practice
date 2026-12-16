const Database = require("better-sqlite3");
const path = require("path");

// Create or open database
const dbPath = path.join(__dirname, "student_practice.db");

const db = new Database(dbPath);

console.log("Database connected successfully!");

// Create Students table
db.exec(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(100) NOT NULL,
        course VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE
    );
`);

// Insert sample students
const insertStudent = db.prepare(`
    INSERT OR IGNORE INTO students (id, name, course, email)
    VALUES (?, ?, ?, ?)
`);

// Create Users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        password_hash VARCHAR(255) NOT NULL
    );
`);

console.log('User Table is Ready!')

insertStudent.run(1, "Alice", "Python", "alice@example.com");
insertStudent.run(2, "John", "JavaScript", "john@example.com");
insertStudent.run(3, "Bob", "Java", "bob@example.com");

console.log("Students table is ready!");

// Export database connection
module.exports = db;
