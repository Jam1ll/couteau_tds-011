import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AgeScreen() {
  const [name, setName] = useState("");
  const [ageData, setAgeData] = useState<{ age: number } | null>(null);

  const predictAge = async () => {
    if (!name) return;
    const response = await fetch(`https://api.agify.io/?name=${name}`);
    const data = await response.json();
    setAgeData(data);
  };

  const getAgeState = (age: number) => {
    if (age < 30)
      return {
        text: "Joven",
        image: "https://cdn-icons-png.freepik.com/512/4441/4441037.png",
      };
    if (age < 60)
      return {
        text: "Adulto",
        image: "https://cdn-icons-png.freepik.com/512/2429/2429675.png",
      };
    return {
      text: "Anciano",
      image:
        "https://cdn.iconscout.com/icon/free/png-256/free-old-man-icon-svg-download-png-3017435.png?f=webp",
    };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Ingresa un nombre:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholderTextColor="#888"
        placeholder="Ej. Meelad"
      />
      <TouchableOpacity style={styles.button} onPress={predictAge}>
        <Text style={styles.buttonText}>Predecir Edad</Text>
      </TouchableOpacity>

      {ageData && ageData.age && (
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Text style={styles.resultText}>Edad: {ageData.age}</Text>
          <Text style={styles.resultText}>
            Estado: {getAgeState(ageData.age).text}
          </Text>
          <Image
            source={{ uri: getAgeState(ageData.age).image }}
            style={{
              width: 150,
              height: 150,
              marginTop: 20,
            }}
          />
        </View>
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
