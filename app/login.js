import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState("");

  const esEmailValido = (email) => /\S+@\S+\.\S+/.test(email);

  const registrarUsuario = async () => {
    const emailLimpio = correo.trim().toLowerCase();

    if (!emailLimpio || !password) {
      alert("Digite correo y contraseña");
      return;
    }
    if (!esEmailValido(emailLimpio)) {
      alert("Correo inválido");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener mínimo 6 caracteres");
      return;
    }

    setCargando(true);
    const { error } = await supabase.auth.signUp({
      email: emailLimpio,
      password: password,
    });
    setCargando(false);

    if (error) {
      alert(error.message);
      return;
    }
    alert("Usuario registrado correctamente");
  };

  const iniciarSesion = async () => {
    const emailLimpio = correo.trim().toLowerCase();

    if (!emailLimpio || !password) {
      alert("Digite correo y contraseña");
      return;
    }
    if (!esEmailValido(emailLimpio)) {
      alert("Correo inválido");
      return;
    }

    setCargando(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: emailLimpio,
      password: password,
    });
    setCargando(false);

    if (error) {
      alert(error.message);
      return;
    }
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido</Text>
      <Text style={styles.subtitulo}>Inicia sesión con tu cuenta</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Correo</Text>
        <TextInput
          style={styles.input}
          placeholder="correo@dominio.com"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable
          style={[styles.boton, cargando && { opacity: 0.6 }]}
          onPress={iniciarSesion}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.botonTexto}>Iniciar sesión</Text>
          )}
        </Pressable>

        <Pressable
          style={styles.botonSecundario}
          onPress={registrarUsuario}
          disabled={cargando}
        >
          <Text style={styles.botonSecundarioTexto}>Registrarme</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 25,
    marginTop: 4,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    elevation: 3,
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  boton: {
    backgroundColor: "#111827",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 4,
  },
  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },
  botonSecundario: {
    marginTop: 14,
    alignItems: "center",
  },
  botonSecundarioTexto: {
    color: "#111827",
    fontWeight: "bold",
  },
});
