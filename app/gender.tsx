import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function GenderScreen() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState<string | null>(null);

  const predictGender = async () => {
    if (!name) return;
    const response = await fetch(`https://api.genderize.io/?name=${name}`);
    const data = await response.json();
    setGender(data.gender);
  };

  const bgColor =
    gender === "male" ? "#1E3A8A" : gender === "female" ? "#831843" : "#121212";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: bgColor, justifyContent: "center" },
      ]}
    >
      <Text style={styles.label}>Ingresa un nombre:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholderTextColor="#888"
        placeholder="Ej. Irma o Juan"
      />
      <TouchableOpacity style={styles.button} onPress={predictGender}>
        <Text style={styles.buttonText}>Predecir</Text>
      </TouchableOpacity>
      {gender && (
        <Text style={styles.resultText}>
          Género: {gender === "male" ? "Masculino 🔵" : "Femenino 🔴"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
  },
  label: { paddingBottom: 10, color: "#3e58ff", fontSize: 16, marginBottom: 5 },
  input: {
    backgroundColor: "#1F1B24",
    color: "#ffffff",
    padding: 15,
    borderRadius: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
    marginBlockEnd: 10,
  },
  button: {
    backgroundColor: "#3e58ff",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
    width: "100%",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  resultText: {
    fontSize: 22,
    color: "#ffffff",
    fontWeight: "bold",
    marginTop: 10,
  },
});
