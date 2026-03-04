import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function UniversitiesScreen() {
  const [country, setCountry] = useState("");
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const searchUniversities = async () => {
    if (!country) return;
    setLoading(true);
    const response = await fetch(
      `https://adamix.net/proxy.php?country=${country.replace(" ", "+")}`,
    );
    const data = await response.json();
    setUniversities(data);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>País (en inglés):</Text>
      <TextInput
        style={styles.input}
        value={country}
        onChangeText={setCountry}
        placeholderTextColor="#888"
        placeholder="Ej. Dominican Republic"
      />
      <TouchableOpacity style={styles.button} onPress={searchUniversities}>
        <Text style={styles.buttonText}>Buscar Universidades</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#3e58ff"
          style={{ marginTop: 20 }}
        />
      ) : (
        <FlatList
          data={universities}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardText}>Dominio: {item.domains[0]}</Text>
              <TouchableOpacity
                onPress={() => Linking.openURL(item.web_pages[0])}
              >
                <Text style={styles.linkText}>Visitar Página Web</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  label: { color: "#3e58ff", fontSize: 16, marginBottom: 15 },
  input: {
    backgroundColor: "#1F1B24",
    color: "#ffffff",
    padding: 15,
    borderRadius: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  button: {
    backgroundColor: "#3e58ff",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: { color: "#ffffff", fontWeight: "bold", fontSize: 16 },
  card: {
    backgroundColor: "#1F1B24",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#333",
  },
  cardTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardText: { color: "#ccc", fontSize: 14 },
  linkText: { color: "#235fec", marginTop: 10, fontWeight: "bold" },
});
