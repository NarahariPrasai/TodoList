import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "n15ch4l111",
    database: "Todopractice"
})

db.connect((err) =>{
    if (err){
        console.log("Error while connecting database", err);
    }else{
        console.log("Database connected successfully");
    }
})

export default db;

