import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/foto.jpeg")}
        style={styles.profilePic}
      />
      <Text style={styles.name}>Jamil Guzmán Feliz</Text>
      <Text style={styles.profession}>Desarrollador de Software</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Email: jamilguzman202@gmail.com</Text>
        <Text style={styles.infoText}>Teléfono: +1 849-802-2082</Text>
        <Text style={styles.infoText}>GitHub: @Jam1ll</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  profilePic: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#3e58ff",
  },
  name: { fontSize: 26, fontWeight: "bold", color: "#ffffff", marginBottom: 5 },
  profession: { fontSize: 18, color: "#da0396", marginBottom: 30 },
  infoBox: {
    backgroundColor: "#1F1B24",
    padding: 20,
    borderRadius: 12,
    width: "100%",
    borderWidth: 1,
    borderColor: "#333",
  },
  infoText: { color: "#ccc", fontSize: 16, marginBottom: 10 },
});
