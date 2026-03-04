import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function WeatherScreen() {
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    // Coordenadas de Santo Domingo, RD
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=18.4861&longitude=-69.9312&current_weather=true",
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima Actual en 🇩🇴</Text>
      {weather ? (
        <View style={styles.card}>
          <Text style={styles.tempText}>{weather.temperature}°C</Text>
          <Text style={styles.cardText}>
            Velocidad del viento: {weather.windspeed} km/h
          </Text>
          <Text style={styles.cardText}>
            Hora de medición: {weather.time.split("T")[1]}
          </Text>
        </View>
      ) : (
        <ActivityIndicator size="large" color="#BB86FC" />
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
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1F1B24",
    padding: 30,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
  },
  tempText: {
    fontSize: 48,
    color: "#BB86FC",
    fontWeight: "bold",
    marginBottom: 10,
  },
  cardText: { color: "#ccc", fontSize: 16, marginTop: 5 },
});
