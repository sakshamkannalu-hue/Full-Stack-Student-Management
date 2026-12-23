
const db = require("../config/db");

// Register a new student
exports.createStudent = (req, res) => {
    const { name, email, phone, age, course, gender } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = `
        INSERT INTO students (name, email, phone, age, course, gender)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, age, course, gender], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student registered successfully!",
            studentId: result.insertId
        });
    });
};

// Get all students
exports.getStudents = (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
};

// Get student by ID
exports.getStudentById = (req, res) => {
    const { id } = req.params;

    db.query("SELECT * FROM students WHERE id = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(results[0]);
    });
};

// Update student details
exports.updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, phone, age, course, gender } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, phone = ?, age = ?, course = ?, gender = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, phone, age, course, gender, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully!"
        });
    });
};

// Delete student
exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully!"
        });
    });
};
