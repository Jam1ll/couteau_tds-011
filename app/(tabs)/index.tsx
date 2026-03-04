import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const tools = [
    { name: "Predictor de Género", route: "/gender" },
    { name: "Predictor de Edad", route: "/age" },
    { name: "Universidades por País", route: "/universities" },
    { name: "Clima en RD", route: "/weather" },
    { name: "Pokédex Básico", route: "/pokemon" },
    { name: "Noticias WordPress", route: "/wordpress" },
    { name: "Acerca de", route: "/about" },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ alignItems: "center", padding: 30 }}
    >
      <Text style={styles.title}>COUTEAU</Text>

      {tools.map((tool, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => router.push(tool.route as any)}
        >
          <Text style={styles.buttonText}>{tool.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
    marginTop: 20,
  },
  button: {
    backgroundColor: "#2131c1",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
    marginTop: 15,
  },
  buttonText: { color: "#ffffff", fontWeight: "bold", fontSize: 16 },
});
