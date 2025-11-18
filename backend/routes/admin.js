import express from 'express';
import db from '../db.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const router = express.Router();

const SECRET_KEY = 'mySuperSecretKey';


router.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM admin WHERE username = ?";

    db.query(sql, [username], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (result.length === 0) {
            return res.status(401).json({ message: "Invalid username" });
        }

        const admin = result[0];

        if (password !== admin.password) {
            return res.status(401).json({ message: "Wrong password" });
        }

        const token = jwt.sign(
            { id: admin.id, username: admin.username, role: admin.role },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.json({ message: "Login successful", token });
    });

});

export default router;




// const sql = "SELECT * FROM admin WHERE username = ? AND password = ?";

// db.query(sql, [username, password],  async (err, result) => {
//     if(err) return res.status(500).json({ error: err.message});

//     if(result.length === 0) {
//         return res.status(401).json({message: "Invalid credentials"});
//     }
    
//     const admin = result[0];

//     if(password != admin.password){
//         return res.status(401).json({message: "Wrong password"});
//     }

//     const token = jwt.sign(
//         { id: admin.id, username: admin.username },
//         SECRET_KEY,
//         { expiresIn: "1h" }
//     );

//     res.json({ message: "Login successful", token});


// });
