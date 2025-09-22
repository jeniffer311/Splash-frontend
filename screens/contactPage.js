import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

const ContactPage = ({ navigation }) => {
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!fullName.trim() || !message.trim()) {
      Alert.alert("Missing info", "Please fill your name and message.");
      return;
    }
    try {
      setLoading(true);
      const response = await fetch("http://192.168.1.5:3000/splash/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName, message }),
      });

      const data = await response.json();
      if (response.ok) {
        Alert.alert("Success", data.message || "Message sent successfully!");
        setFullName("");
        setMessage("");
      } else {
        Alert.alert("Error", data.message || "Could not send message");
      }
    } catch (error) {
      Alert.alert("Network error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    navigation?.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Close button */}
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Icon name="x" size={24} color="#fff" />
        </TouchableOpacity>

        {/* Title and Description */}
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Contact us</Text>
          <Text style={styles.subtitle}>
            Wireframe is still important for ideation.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Full Name Input */}
          <View style={styles.inputContainer}>
            <Icon name="user" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Full Name"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
              placeholderTextColor="#999"
            />
          </View>

          {/* Message Input */}
          <View style={[styles.inputContainer, styles.messageContainer]}>
            <Icon
              name="mail"
              size={20}
              color="#666"
              style={styles.messageIcon}
            />
            <TextInput
              style={[styles.textInput, styles.messageInput]}
              placeholder="Write your message"
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholderTextColor="#999"
            />
          </View>

          {/* Send Message Button */}
          <TouchableOpacity
            style={[styles.sendButton, loading && { opacity: 0.6 }]}
            onPress={handleSendMessage}
            disabled={loading}
          >
            <Text style={styles.sendButtonText}>
              {loading ? "Sending..." : "Send Message"}
            </Text>
            <Icon
              name="arrow-right"
              size={20}
              color="#FFF"
              style={styles.arrowIcon}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  closeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: "#FFA500",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "#FFA500",
  },
  headerContainer: {
    marginTop: 40,
    marginBottom: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    lineHeight: 22,
    textAlign: "center",
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1.5,
    borderColor: "#333",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
  },
  messageContainer: {
    minHeight: 120,
    alignItems: "flex-start",
  },
  inputIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  messageIcon: {
    marginRight: 12,
    marginTop: 5,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    paddingVertical: 0,
  },
  messageInput: {
    minHeight: 80,
    textAlignVertical: "top",
    paddingTop: 0,
  },
  sendButton: {
    flexDirection: "row",
    backgroundColor: "#FFA500",
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  arrowIcon: {
    marginLeft: 5,
  },
});

export default ContactPage;
