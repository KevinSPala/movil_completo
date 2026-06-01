import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Detalle() {
  const router = useRouter();
  const { mensaje, respuesta, fecha } = useLocalSearchParams();

  const formatearFecha = (f) => {
    const d = new Date(f);
    return d.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Detalle de conversación</Text>

      <Text style={styles.etiqueta}>Tu mensaje</Text>
      <View style={styles.burbuja}>
        <Text style={styles.textoMensaje}>{mensaje}</Text>
      </View>

      <Text style={styles.etiqueta}>Respuesta de la IA</Text>
      <View style={[styles.burbuja, styles.burbujaIA]}>
        <Text style={styles.textoRespuesta}>{respuesta}</Text>
      </View>

      <Text style={styles.fecha}>{formatearFecha(fecha)}</Text>

      <Pressable style={styles.boton} onPress={() => router.push("/lista")}>
        <Text style={styles.botonTexto}>Volver al historial</Text>
      </Pressable>

      <Pressable style={styles.botonSecundario} onPress={() => router.push("/")}>
        <Text style={styles.botonSecundarioTexto}>Ir al chat</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f3f4f6",
    flexGrow: 1,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  burbuja: {
    backgroundColor: "#111827",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  burbujaIA: {
    backgroundColor: "white",
    elevation: 2,
  },
  textoMensaje: {
    color: "white",
    fontSize: 15,
    lineHeight: 22,
  },
  textoRespuesta: {
    color: "#111827",
    fontSize: 15,
    lineHeight: 22,
  },
  fecha: {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: 12,
    marginBottom: 24,
  },
  boton: {
    backgroundColor: "#111827",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  botonSecundario: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  botonSecundarioTexto: {
    color: "#111827",
    fontWeight: "bold",
    fontSize: 15,
  },
});
