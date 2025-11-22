const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL connection
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD",
    database: "testdb"
});

connection.connect(err => {
    if (err) {
        console.error("MySQL connection failed:", err);
    } else {
        console.log("Connected to MySQL!");
    }
});

// Route to handle update
app.post("/update-user", (req, res) => {
    const { id, username, email } = req.body;
    const query = "UPDATE users SET username = ?, email = ? WHERE id = ?";
    connection.execute(query, [username, email, id], (err, results) => {
        if (err) {
            res.send("Error updating user: " + err);
        } else {
            res.send("Profile updated successfully!");
        }
    });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
