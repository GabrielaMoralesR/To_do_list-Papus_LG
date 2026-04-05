import dotenv from "dotenv";
dotenv.config();

import express, { Express, Request, Response } from "express";
import mysql, { Connection, FieldPacket, PoolOptions, RowDataPacket } from "mysql2/promise";

//VARIABLES DE ENTORNO PARA CONECTAR CON LA BASE DE DATOS
const access : PoolOptions = {
  host: process.env["DB_HOST"] || "",
  port: Number(process.env["DB_PORT"]) || 0,
  user: process.env["DB_USER"] || "",
  password: process.env["DB_PASSWORD"] || "",
  database: process.env["DB_DATABASE"]
};

//Hacer la conexion a la base de datos 
const conn : Connection = mysql.createPool(access)


//SE CREA INTERFACES PARA TENER UN MEJOR MANEJO DE LAS TABLAS
interface Tareas extends RowDataPacket{
    id : number,
    titulo : string,
    descripcion : string,
    fecha : string,
    hora : string,
    status : string,
    id_categoria: number
}

interface Categorias extends RowDataPacket{
    id_categoria: number,
    nombre: string
}

const app : Express = express();

//LEVANTAR SERVIDOR 
const port : number = Number(process.env["MYPORT"]) || 3000
app.listen(port, "0.0.0.0", ()=>{
    console.log(`Escuchando en el servidor ${port}`)
})


//PARA HACER CONSULTAS A LA BASE DE DATOS
app.get("/", async(req: Request, res: Response) => {
    try{
        const resultDb : [Tareas[], FieldPacket[]]= await conn.query("SELECT * FROM tareas")
        res.send(resultDb[0])
    }
    catch (err){
        res.send("Error en la base de datos")
        console.log("SNCHBAI", err)
    }
})
