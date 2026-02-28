const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Boulalaoumaima27032005",
    database: "english_db"
});

db.connect(err => {
    if(err) console.log("DB connection failed:", err);
    else console.log("✅ MySQL Connected");
});

// Signup
app.post('/signup',(req,res)=>{
    const {username,password} = req.body;
    if(!username||!password) return res.json({success:false,message:"All fields required"});
    db.query("SELECT * FROM users WHERE username=?",[username],(err,result)=>{
        if(err) return res.json({success:false,message:"DB Error"});
        if(result.length>0) return res.json({success:false,message:"Username exists"});
        db.query("INSERT INTO users (username,password) VALUES (?,?)",[username,password],(err2)=>{
            if(err2) return res.json({success:false,message:"DB Error"});
            res.json({success:true});
        });
    });
});

// Login
app.post('/login',(req,res)=>{
    const {username,password} = req.body;
    db.query("SELECT * FROM users WHERE username=? AND password=?",[username,password],(err,result)=>{
        if(err) return res.json({success:false,message:"DB Error"});
        if(result.length>0) return res.json({success:true});
        return res.json({success:false,message:"Invalid credentials"});
    });
});

// Lessons
app.get('/lessons',(req,res)=>{
    const level=req.query.level;
    db.query("SELECT * FROM lessons WHERE level=?",[level],(err,result)=>{
        if(err) return res.json([]);
        res.json(result);
    });
});

// Frontend
const frontendDir = path.join(__dirname,'frontend');
app.use(express.static(frontendDir));

// أي رابط غير معروف → index.html
app.use((req,res)=>{
    res.sendFile(path.join(frontendDir,'index.html'));
});

app.listen(3000,()=>console.log("Server running on http://localhost:3000"));