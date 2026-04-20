import db from "../connection/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const login = (req, res) => {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], async(err, data) => {
        if(err)
            return res.status(500).json({ message: "Server error", error: err});
        if(data.length === 0)
            return res.status(404).json({message: "user not found", error: err});

        const user = data[0];

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid)
            return res.status(400).json({message: "Invalid password" });

        const token = jwt.sign();

        const{   , ...OtherDetails} = user;

        return res.status(200).json({
            status: 1,
            message: "Login succesful",
            token: token,
            user: OtherDetails
        });
    });
};