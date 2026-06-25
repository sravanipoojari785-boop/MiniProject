const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Naga@12345",
    database: "notification_system"
});

db.connect(err => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/notifications", (req, res) => {
    db.query("SELECT * FROM notifications", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});
app.post("/add-notification", (req, res) => {

    const { user_id, message } = req.body;

    const sql =
        "INSERT INTO notifications (user_id, message) VALUES (?, ?)";

    db.query(sql, [user_id, message], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "Notification Added Successfully"
        });

    });

});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});