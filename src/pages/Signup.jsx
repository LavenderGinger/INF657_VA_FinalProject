import React, { useContext, useState } from "react";
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, Image } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Signup({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const handleSignup = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Info", "Please fill out all fields.");
      return;
    }

    if (!isEmailValid(email)) {
        Alert.alert("Invalid Email", "Please enter a valid email address.");
        return;
    }

    if (password.length < 6) {
        Alert.alert("Weak Password", "Password must be at least 6 characters.");
        return;
    }

    try {
      setIsLoading(true);
      await signup(email.trim(), password);
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../images/image1.png")}
        style={styles.anImage}
        resizeMode="contain"
      />

      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to post and manage items.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password:</Text>
        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Create a password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.toggleText}>
              {showPassword ? "Hide" : "Show"}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.signupButton}
          onPress={handleSignup}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.signupButtonText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginText}>
            Already have an account? Log in!
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faeed0",
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#000080",
  },
  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 8,
    fontStyle: "italic",
  },
  form: {
    gap: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000080",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
  },
  toggleButton: {
    marginLeft: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  toggleText: {
    color: "#FF8400",
    fontWeight: "600",
  },
  signupButton: {
    backgroundColor: "#FF8400",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  signupButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
  loginText: {
    color: "#FF8400",
    textAlign: "center",
    marginTop: 10,
    fontWeight: "600",
  },
  anImage: {
    width: "100%",
    height: 100,
    marginTop: 9,
    marginBottom: 1,
    alignSelf: "center",
  }
});