import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen({ navigation }) {
      const navigateToLogin = () => {
    // Navigate to login page
    navigation?.navigate("Login");
  };
  return (
    <View style={styles.container}>
      {/* Card */}
      <View style={styles.card}>
        {/* Image with overlay circle */}
        <View style={styles.imageWrapper}>
          <View style={styles.overlayCircle} />

          <Image
            source={require("../assets/au_pixar_luca_movie_poster_9880530d.jpeg")} // your image URL
            style={styles.image}
          />
        </View>

        {/* Title */}
        <Text style={styles.title}>Adstarz Welcome Kit</Text>

        {/* Description */}
        <Text style={styles.description}>
          Adstarz is still important for ideation. It will help you to quickly
          test idea.
        </Text>

        {/* Bottom row with dots + arrow button */}
        <View style={styles.bottomRow}>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>

          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => navigation.navigate("NextPage")} // navigate somewhere
          >
            <Ionicons
              name="arrow-forward"
              size={22}
              color="#000"
              onPress={navigateToLogin}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f3",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 300,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 4,
  },
  imageWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  image: {
    borderRadius: 16,
    resizeMode: "contain",
  },
  overlayCircle: {
    position: "absolute",
    top: -10,
    left: -20,
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 2,
    backgroundColor: "#FF6B6B",
    borderColor: "#FF6B6B",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 10,
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dots: {
    flexDirection: "row",
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ddd",
    marginHorizontal: 2,
  },
  activeDot: {
    backgroundColor: "#ff6600",
  },
  arrowButton: {
    backgroundColor: "#FFC107",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
