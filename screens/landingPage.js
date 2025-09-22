// LandingPage.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function LandingPage({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Circle with C */}
      <View style={styles.circle}>
        <Text style={styles.cText}>
          C<Text style={styles.dot}>.</Text>
        </Text>
      </View>
      {/* App name */}
      <Text style={styles.appName} onPress={() => navigation.navigate("Home")}>
        Adstarz
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E40FF", // blue background
    justifyContent: "center",
    alignItems: "center",
  },
  circle: {
    backgroundColor: "#FFC107", // yellow circle
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  cText: {
    fontSize: 90,
    color: "#fff",
    fontWeight: "bold",
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
  },
  dot: {
    fontSize: 20,
    color: "#fff",
    textShadowOffset: { width: 1, height: 1 },
    textShadowColor: "#000",
    textShadowRadius: 10,

    fontWeight: "bold",
  },
  appName: {
    position: "absolute",
    bottom: 60, // push to bottom
    color: "#fff",
    fontSize: 18,
    letterSpacing: 1,
  },
});
