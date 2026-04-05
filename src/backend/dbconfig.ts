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
        console.log("ERROR", err)
    }
})

//Para insertar datos a la base de datos

// Permite a Express interpretar datos en formato JSON, sin esto, req.body sería undefined
app.use(express.json());

// Ruta POST (CREAR) para insertar una nueva tarea
app.post("/tareas/insert", async (req: Request, res: Response) => {
  try {
    // Se extraen los datos enviados desde el frontend (req.body)
    const { titulo, descripcion, fecha, hora, status, id_categoria } = req.body;
    //consulta
    const resultDb: [any, FieldPacket[]] = await conn.query(
      "INSERT INTO tareas (titulo, descripcion, fecha, hora, status, id_categoria) VALUES (?, ?, ?, ?, ?, ?)",
      [titulo, descripcion, fecha, hora, status, id_categoria]
    );
    // Se envía la respuesta al cliente con el resultado
    res.send(resultDb[0]);

  } catch (err) {
    // Avisa al cliente
    res.send("Error en la base de datos");
    // Se imprime el error real en consola
    console.log("ERROR", err);
  }
});

//Para modificar (PUT) tareas en la base de datos

// Se utiliza :id como parámetro dinámico en la URL
app.put("/tareas/update/:id", async (req: Request, res: Response) => {
  try {
    const { titulo, descripcion, fecha, hora, status, id_categoria } = req.body;

    // Consulta SQL para actualizar la tarea
    const resultDb: [any, FieldPacket[]] = await conn.query(
      `UPDATE tareas 
       SET titulo = ?, descripcion = ?, fecha = ?, hora = ?, status = ?, id_categoria = ?
       WHERE id = ?`,
      [titulo, descripcion, fecha, hora, status, id_categoria, req.params["id"]]
    );

    res.send(resultDb[0]);

  } catch (err) {
    res.send("Error al actualizar la tarea");
    console.log("ERROR", err);
  }
});


// Para eliminar (DELETE) una tarea en la base de datos
//:id es dato dinamico
app.delete("/tareas/update/:id", async(req: Request, res: Response) => {
    try{
    const resultDb : [Tareas[], FieldPacket[]] = await conn.query(
        `DELETE FROM tareas WHERE id=?`,[req.params["id"]]
    );
    res.send(resultDb[0]);
    } catch (err) {
        res.send("Error al eliminar la tarea")
        console.log("ERROR",err)
    }
})