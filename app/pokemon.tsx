import { Audio } from "expo-av";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PokemonScreen() {
  const [pokemon, setPokemon] = useState("");
  const [data, setData] = useState<any>(null);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const searchPokemon = async () => {
    if (!pokemon) return;
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`,
      );
      if (response.ok) {
        const json = await response.json();
        setData(json);
      } else {
        alert("Pokémon no encontrado");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const playCry = async () => {
    if (data && data.cries && data.cries.latest) {
      const { sound: newSound } = await Audio.Sound.createAsync({
        uri: data.cries.latest,
      });
      setSound(newSound);
      await newSound.playAsync();
    }
  };

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ alignItems: "center" }}
    >
      <Text style={styles.label}>Nombre del Pokémon:</Text>
      <TextInput
        style={styles.input}
        value={pokemon}
        onChangeText={setPokemon}
        placeholderTextColor="#888"
        placeholder="Ej. Pikachu"
      />
      <TouchableOpacity style={styles.button} onPress={searchPokemon}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {data && (
        <View style={styles.resultContainer}>
          <Image
            source={{ uri: data.sprites.front_default }}
            style={{ width: 200, height: 200 }}
          />
          <Text style={styles.nameText}>{data.name.toUpperCase()}</Text>
          <Text style={styles.infoText}>Exp. Base: {data.base_experience}</Text>
          <Text style={styles.infoText}>
            Habilidades:{" "}
            {data.abilities.map((a: any) => a.ability.name).join(", ")}
          </Text>
          <TouchableOpacity style={styles.soundButton} onPress={playCry}>
            <Text style={styles.buttonText}>Reproducir Sonido 🔊</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  label: {
    color: "#3e58ff",
    fontSize: 16,
    marginBottom: 5,
    alignSelf: "stretch",
    paddingBottom: 10,
  },
  input: {
    backgroundColor: "#1F1B24",
    color: "#ffffff",
    padding: 15,
    borderRadius: 30,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
    alignSelf: "stretch",
  },
  button: {
    backgroundColor: "#3e58ff",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 10,
    alignSelf: "stretch",
  },
  soundButton: {
    backgroundColor: "#03DAC6",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    alignSelf: "stretch",
  },
  buttonText: { color: "#ffffff", fontWeight: "bold", fontSize: 16 },
  resultContainer: {
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "#1F1B24",
    padding: 20,
    borderRadius: 12,
    width: "100%",
  },
  nameText: { fontSize: 24, color: "#d23131", fontWeight: "bold" },
  infoText: { color: "#ccc", fontSize: 16, marginTop: 10, textAlign: "center" },
});
