import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  fecha: string;
  hora: string;
  status: string;
  id_categoria: number;
}

const TestConexion = () => {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const obtenerTareas = async () => {
      try {
        const response = await fetch("http://10.0.0.10:3010/");
        const data = await response.json();

        setTareas(data);
        setMsg("Conexión exitosa");
      } catch (error) {
        setMsg("Error al conectar con el servidor");
        console.log(error);
      }
    };

    obtenerTareas();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.mensaje}>{msg}</Text>

      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.titulo}>{item.titulo}</Text>
            <Text>{item.descripcion}</Text>
            <Text>{item.fecha} - {item.hora}</Text>
            <Text>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default TestConexion;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  mensaje: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "bold",
  },
});