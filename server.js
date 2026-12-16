const express = require("express"); // imports express module
const path = require("path");
const db = require("./db");
const cors = require("cors"); // To handle CORS
const bcrypt = require("bcryptjs"); // To hash passwords
const session = require("express-session"); // To handle sessions

const app = express(); // express() creates Expres application

const PORT = 3000; // PORT is the port number on which the server will run

// Read JSON data from frontend
app.use(express.json());

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
//app.use(cors({ origin: "http://127.0.0.1:5500", credentials: true }));

// Session Configuration

app.use(session({
    secret: process.env.SESSION_SECRET || "dev-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        //maxAge: 3600000 
    }
}));

// Authentication middleware

function requireLogin(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({
            message: "Please login first"
        });
    }
    next();
}
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please enter all details"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: "Password must be atleast 8 characters"
        });
    }

    try {
        const existingUser = db.prepare(
            "SELECT * FROM users WHERE email = ?"
        ).get(email);
        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const result = db.prepare(
            "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)"
        ).run(name, email, passwordHash);

        res.status(201).json({
            message: "User registered successfully!",
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to register user",
            error: error.message
        });
    }
});

// Login API

    app.post("/api/login", async (req, res) => {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        try {

            const user = db.prepare(
                "SELECT * FROM users WHERE email = ?"
            ).get(email);

            if (!user) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const isPasswordValid = await bcrypt.compare(password, user.password_hash);

            if (!isPasswordValid) {
                return res.status(401).json({
                    message: "Invalid password"
                });
            }

            req.session.regenerate((error) => {
                if (error) {
                    return res.status(500).json({
                        message: "Unable to create login session"
                    })
                }


                req.session.userId = user.id;
                //req.session.userEmail = user.email;

                res.json({
                    message: "Login successful!",
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            });

        } catch (error) {

            res.status(500).json({
                message: "Login failed",
            });

        }

    });

    // PROTECTED PROFILE API
    app.get("/api/profile", requireLogin, (req, res) => {

        const user = db.prepare(
            "SELECT id, name, email FROM users WHERE id = ?"
        ).get(req.session.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Welcome to your dashboard!",
            user: user
        });
    });

    // LOGOUT API
    app.post("/api/logout", (req, res) => {

        req.session.destroy((error) => {

            if (error) {
                return res.status(500).json({
                    message: "Unable to log out"
                });
            }

            res.clearCookie("connect.sid", {
                httpOnly: true,
                sameSite: "lax"
            });

            res.json({
                message: "Logged out successfully!"
            });

        });

    });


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