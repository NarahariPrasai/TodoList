import db from "../connection/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const register = (req, res) => {
    const { name, email, password} = req.body;

    const QueryCheck = "SELECT * FROM users WHERE email = ?";
    db.query(QueryCheck, [email], async(err, data) =>{
        
    })
}