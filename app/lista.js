import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

function MenuNavegacion({ router }) {
  return (
    <View style={styles.menuContainer}>
      <Pressable style={styles.menuBoton} onPress={() => router.push("/")}>
        <Text style={styles.menuTexto}>Chat</Text>
      </Pressable>
      <Pressable style={styles.menuBoton} onPress={() => router.push("/lista")}>
        <Text style={styles.menuTexto}>Historial</Text>
      </Pressable>
    </View>
  );
}

export default function Lista() {
  const router = useRouter();
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    cargarHistorial();
  }, []);

  const cargarHistorial = async () => {
    const { data: userData } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from("conversaciones")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      alert(error.message);
      return;
    }
    setDatos(data);
  };

  const formatearFecha = (fecha) => {
    const d = new Date(fecha);
    return d.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <View style={styles.container}>
      <MenuNavegacion router={router} />
      <Text style={styles.titulo}>Historial de conversaciones</Text>

      <FlatList
        data={datos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/detalle",
                params: {
                  id: String(item.id),
                  mensaje: item.mensaje,
                  respuesta: item.respuesta,
                  fecha: item.created_at,
                },
              })
            }
          >
            <Text style={styles.mensaje} numberOfLines={2}>
              {item.mensaje}
            </Text>
            <Text style={styles.respuesta} numberOfLines={2}>
              {item.respuesta}
            </Text>
            <Text style={styles.fecha}>{formatearFecha(item.created_at)}</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No hay conversaciones guardadas aún.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f3f4f6",
  },
  menuContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  menuBoton: {
    flex: 1,
    backgroundColor: "#111827",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  menuTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    gap: 4,
  },
  mensaje: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  respuesta: {
    fontSize: 13,
    color: "#6b7280",
  },
  fecha: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 4,
  },
  vacio: {
    textAlign: "center",
    color: "#9ca3af",
    marginTop: 40,
    fontSize: 15,
  },
});
