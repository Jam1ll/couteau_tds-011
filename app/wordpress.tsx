import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function WordPressScreen() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://slippedisc.com/wp-json/wp/v2/posts?per_page=3")
      .then((res) => res.json())
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar las noticias:", error);
        setLoading(false);
      });
  }, []);

  const stripHTML = (html: string) => {
    if (!html) return "";
    return html
      .replace(/<[^>]+>/g, "")
      .replace(/\[&hellip;\]/g, "...")
      .replace(/&#8211;/g, "-")
      .replace(/&#8217;/g, "'")
      .trim();
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3083/3083315.png",
        }}
        style={{
          width: 80,
          height: 80,
          alignSelf: "center",
          marginBottom: 20,
          tintColor: "#f8fcb0",
        }}
      />
      <Text style={styles.title}>Mundo Clásico & Ópera</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#f8fcb0" />
      ) : (
        <FlatList
          data={news}
          keyExtractor={(item) =>
            item.id?.toString() || Math.random().toString()
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {stripHTML(item.title?.rendered)}
              </Text>
              <Text style={styles.cardText} numberOfLines={3}>
                {stripHTML(item.excerpt?.rendered)}
              </Text>
              <TouchableOpacity onPress={() => Linking.openURL(item.link)}>
                <Text style={styles.linkText}>Leer Artículo Completo 🎻</Text>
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
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1F1B24",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#333",
  },
  cardTitle: {
    color: "#f8fcb0",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  cardText: { color: "#ccc", fontSize: 14, lineHeight: 20 },
  linkText: { color: "#eda37e", marginTop: 15, fontWeight: "bold" },
});
