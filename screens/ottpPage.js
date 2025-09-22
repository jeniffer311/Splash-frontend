import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";

// Simple text-based icon component
const TextIcon = ({ name, size = 24, color = "#333", style }) => {
  const iconMap = {
    "chevron-left": "‹",
  };
  return (
    <Text style={[{ fontSize: size, color }, style]}>
      {iconMap[name] || "●"}
    </Text>
  );
};

const OTPPage = ({ navigation, route }) => {
  // email passed from SignUpPage
  const email = route?.params?.email;

  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [loading, setLoading] = useState(false);

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join("");
    if (otpCode.length < 4) {
      Alert.alert("Error", "Please enter the complete OTP");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://192.168.1.5:3000/splash/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp: otpCode }),
      });

      const data = await response.json();
      if (response.ok) {
        Alert.alert("Success", data.message, [
          {
            text: "OK",
            onPress: () => navigation.navigate("Login"), // or Dashboard
          },
        ]);
      } else {
        Alert.alert("Verification Failed", data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("Verify OTP error:", error);
      Alert.alert("Error", "Unable to verify OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGetNew = () => {
    // optional: call your backend resend endpoint here
    console.log("Requesting new OTP");
  };

  const goBack = () => {
    navigation?.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}>
          <TextIcon name="chevron-left" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>One time pass</Text>
      </View>

      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <View style={styles.personIllustration}>
          <View style={styles.personBody}>
            <View style={styles.personHead} />
            <View style={styles.personTorso} />
          </View>
        </View>
      </View>

      {/* OTP Input */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={inputRefs[index]}
            style={[styles.otpInput, digit ? styles.otpInputFilled : null]}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="numeric"
            maxLength={1}
            textAlign="center"
          />
        ))}
      </View>

      {/* Get new link */}
      <View style={styles.getNewContainer}>
        <Text style={styles.getNewText}>Didn't get code? </Text>
        <TouchableOpacity onPress={handleGetNew}>
          <Text style={styles.getNewLink}>Get new</Text>
        </TouchableOpacity>
      </View>

      {/* Verify Button */}
      <TouchableOpacity
        style={[styles.verifyButton, loading && { opacity: 0.5 }]}
        onPress={handleVerify}
        disabled={loading}
      >
        <Text style={styles.verifyButtonText}>
          {loading ? "Verifying..." : "Verify"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    backgroundColor: "#FFA500",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  illustrationContainer: {
    backgroundColor: "#FFA500",
    paddingBottom: 40,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 200,
  },
  personIllustration: {
    alignItems: "center",
    justifyContent: "center",
  },
  personBody: {
    alignItems: "center",
  },
  personHead: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#333",
    marginBottom: 10,
  },
  personTorso: {
    width: 80,
    height: 100,
    borderRadius: 40,
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#333",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    marginTop: 60,
    marginBottom: 30,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    borderRadius: 15,
    marginHorizontal: 8,
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    backgroundColor: "#FAFAFA",
  },
  otpInputFilled: {
    borderColor: "#333",
    backgroundColor: "#FFFFFF",
  },
  getNewContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  getNewText: {
    fontSize: 16,
    color: "#666",
  },
  getNewLink: {
    fontSize: 16,
    color: "#FF6B35",
    fontWeight: "600",
  },
  verifyButton: {
    backgroundColor: "#333",
    borderRadius: 25,
    paddingVertical: 16,
    marginHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  verifyButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default OTPPage;
