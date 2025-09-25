const express = require("express")
const fs=require("fs"); //fileSystem
const path=require("path")//caminho de arquivo do banco de dados
const bcrypt=require("bcrypt")
const jwt= require("jsonwebtoken")

const app = express();
const port = 5001;

app.use(cors());
app.use(express.js());

app.listen(port,()=>{
    console.log ('servidor rodando https://localhost:${port}')
}
)