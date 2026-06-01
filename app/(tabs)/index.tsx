import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase";

// Reemplaza con tu API Key de OpenAI
const OPENAI_API_KEY = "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";

type MenuNavegacionProps = {
  router: ReturnType<typeof useRouter>;
  onLogout: () => void;
};

function MenuNavegacion({ router, onLogout }: MenuNavegacionProps) {
  return (
    <View style={styles.menuContainer}>
      <Pressable style={styles.menuBoton} onPress={() => router.push("/")}>
        <Text style={styles.menuTexto}>Chat</Text>
      </Pressable>
      <Pressable style={styles.menuBoton} onPress={() => router.push("/lista")}>
        <Text style={styles.menuTexto}>Historial</Text>
      </Pressable>
      <Pressable style={styles.menuBotonSalir} onPress={onLogout}>
        <Text style={styles.menuTexto}>Salir</Text>
      </Pressable>
    </View>
  );
}

type Mensaje = { role: "assistant" | "user"; content: string };

export default function Home() {
  const router = useRouter();
  const [mensajes, setMensajes] = useState<Mensaje[]>([
    { role: "assistant", content: "Hola, soy tu asistente. ¿En qué te puedo ayudar?" },
  ]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);

  // Verificar sesión activa
  useEffect(() => {
    const verificar = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) router.replace("/login");
    };
    verificar();
  }, []);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  const enviarMensaje = async () => {
    const msgTexto = texto.trim();
    if (!msgTexto || cargando) return;

    if (OPENAI_API_KEY === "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") {
      alert("Muy bien y tu");
      return;
    }

    const nuevosMensajes: Mensaje[] = [...mensajes, { role: "user", content: msgTexto }];
    setMensajes(nuevosMensajes);
    setTexto("");
    setCargando(true);

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            { role: "system", content: "Eres un asistente útil y amigable. Responde en español." },
            ...nuevosMensajes.map(({ role, content }) => ({ role, content })),
          ],
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || "Error en la API");
      }

      const data = await response.json();
      const respuesta = data.choices[0].message.content;

      setMensajes((prev) => [...prev, { role: "assistant", content: respuesta }]);

      // Guardar en Supabase
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;
      if (!userId) {
        throw new Error("Usuario no autenticado");
      }
      await supabase.from("conversaciones").insert([
        {
          user_id: userId,
          mensaje: msgTexto,
          respuesta: respuesta,
        },
      ]);
    } catch (e) {
      alert((e as Error).message || "Error al conectar con OpenAI");
    } finally {
      setCargando(false);
    }
  };

  const renderMensaje = ({ item }: { item: Mensaje }) => {
    const esUsuario = item.role === "user";
    return (
      <View style={[styles.burbuja, esUsuario ? styles.burbujaUsuario : styles.burbujaIA]}>
        <Text style={[styles.burbujaTexto, esUsuario ? styles.textoUsuario : styles.textoIA]}>
          {item.content}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      <MenuNavegacion router={router} onLogout={cerrarSesion} />

      <FlatList
        data={mensajes}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderMensaje}
        contentContainerStyle={styles.lista}
        onContentSizeChange={() => {}}
      />

      {cargando && (
        <View style={styles.cargandoRow}>
          <ActivityIndicator size="small" color="#111827" />
          <Text style={styles.cargandoTexto}>Respondiendo...</Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={texto}
          onChangeText={setTexto}
          placeholder="Escribe un mensaje..."
          placeholderTextColor="#9ca3af"
          multiline
        />
        <Pressable
          style={[styles.botonEnviar, (!texto.trim() || cargando) && styles.botonDesactivado]}
          onPress={enviarMensaje}
          disabled={!texto.trim() || cargando}
        >
          <Text style={styles.botonEnviarTexto}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 16,
  },
  menuContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  menuBoton: {
    flex: 1,
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  menuBotonSalir: {
    flex: 1,
    backgroundColor: "#b91c1c",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  menuTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
  lista: {
    gap: 10,
    paddingBottom: 10,
  },
  burbuja: {
    maxWidth: "78%",
    padding: 12,
    borderRadius: 14,
  },
  burbujaUsuario: {
    backgroundColor: "#111827",
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  burbujaIA: {
    backgroundColor: "white",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
    elevation: 1,
  },
  burbujaTexto: {
    fontSize: 15,
    lineHeight: 21,
  },
  textoUsuario: {
    color: "white",
  },
  textoIA: {
    color: "#111827",
  },
  cargandoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
  },
  cargandoTexto: {
    color: "#6b7280",
    fontSize: 14,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#f3f4f6",
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
    color: "#111827",
  },
  botonEnviar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#111827",
    alignItems: "center",
    justifyContent: "center",
  },
  botonDesactivado: {
    backgroundColor: "#d1d5db",
  },
  botonEnviarTexto: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
