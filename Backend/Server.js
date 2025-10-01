const express=require("express");
const cors = require("cors");
const mysql= require("mysql2");
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"462001",
    database: "todo" 
})

db.connect((err)=>{
    if(err){
        console.log("Error Occured! during connecting database");
        return;
    }else{
        console.log("Connected to database");
    }
})


app.listen(3000,()=>{
    console.log("Stated My Server");
})

app.get("/",(req,res)=>{
    console.log("Default Route");
    db.query("select * from todoItems",(err,result)=>{
        if(err){
            console.log("Error Occured! in databaseTable",err);
            return;
        }else{
            console.log("From Database Tables are succesfully created:",result);
        }
        res.send(result);
    })
})

app.post("/add-item",(req,res)=>{
    console.log(req.body);
    
    db.query(`insert into todoItems(ItemDescription) values ('${req.body.text}')`,(err,results)=>{
        if(err){
            console.log("Error Occured! in Database",err);
            return;
        }else{
            console.log("Successfully Inserted valus from frontend server");
        }

        res.send("Added Successfully");
    })
})

app.put("/edit-item",(req,res)=>{
    console.log("Line 58:",req.body);
db.query(`update todoItems set ItemDescription="${req.body.ItemDescription}" where ID=${req.body.ID};`,(err,results)=>{
        if(err){
            console.log("Error Occured! in Database",err);
            return;
        }else{
            console.log("Successfully Inserted valus from frontend server");
        }
        res.send("Success");

    })
})