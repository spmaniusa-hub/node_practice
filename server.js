const express = require("express"); // imports express module
const path = require("path");
const db = require("./db");
const cors = require("cors"); // To handle CORS

const app = express(); // express() creates Expres application

const PORT = 3000; // PORT is the port number on which the server will run

// Read JSON data from frontend
app.use(express.json());

app.use(cors({ origin: "http://127.0.0.1:5500" }));

// Open frontend files from public folder
app.use(express.static(path.join(__dirname, "public")));

// GET API - Get all students
app.get("/api/students", (req, res) => {

    const students = db.prepare(
        "SELECT * FROM students ORDER BY id"
    ).all();

    res.json(students);

});

// GET API - Get one student
app.get("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = db.prepare(
        "SELECT * FROM students WHERE id = ?"
    ).get(id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);

});

// POST API - Add a student
app.post("/api/students", (req, res) => {

    const { name, course, email } = req.body;

    if (!name || !course || !email) {
        return res.status(400).json({
            message: "Please enter all details"
        });
    }

    try {

        const result = db.prepare(
            "INSERT INTO students (name, course, email) VALUES (?, ?, ?)"
        ).run(name, course, email);

        res.status(201).json({
            message: "Student added successfully!",
            id: result.lastInsertRowid
        });

    } catch (error) {

        res.status(400).json({
            message: "Unable to add student",
            error: error.message
        });

    }

});

// PUT API - Update a student
app.put("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const { name, course, email } = req.body;

    if (!name || !course || !email) {
        return res.status(400).json({
            message: "Please enter all details"
        });
    }

    try {

        const result = db.prepare(`
            UPDATE students
            SET name = ?, course = ?, email = ?
            WHERE id = ?
        `).run(name, course, email, id);

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully!"
        });

    } catch (error) {

        res.status(400).json({
            message: "Unable to update student",
            error: error.message
        });

    }

});

// DELETE API - Delete a student
app.delete("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const result = db.prepare(
        "DELETE FROM students WHERE id = ?"
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json({
        message: "Student deleted successfully!"
    });

});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});