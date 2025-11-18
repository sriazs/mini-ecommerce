import express from "express";
import db from "../db.js";
import { verifyToken } from "../auth.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) =>{
    db.query("SELECT * FROM products", (err, result) => {
        if(err) return res.status(500).json({ error: err.message });
        res.json(result)
    });
});


router.post("/", verifyToken, (req, res) =>{
    if (req.admin.role !== "admin") {
        return res.status(403).json({ message: "Access denied: Admins only" });
    }
    const { name , price, category, stock } = req.body;

    const sql = "INSERT INTO products (name, price, category, stock) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, price, category, stock], (err, result) => {
            if(err) return res.status(500).json({ error: err.message });
            res.json({message: "Product added", id: result.insertId});
        }
    )
});

export default router;