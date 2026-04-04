import mysql, { Connection, PoolOptions, RowDataPacket } from "mysql2/promise";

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
interface tareas extends RowDataPacket{
    id : number,
    titulo : string,
    descripcion : string,
    fecha : string,
    hora : string,
    status : string,
    id_categoria: number
}

interface categorias extends RowDataPacket{
    id_categoria: number,
    nombre: string
}

