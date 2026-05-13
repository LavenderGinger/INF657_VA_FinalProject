import React, { useContext, useState } from "react";
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet, Image } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Login({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isEmailValid = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Info", "Enter both your email and password, please.");
      return;
    }

    if (!isEmailValid(email)) {
        Alert.alert("Invalid Email", "Please enter a valid email address.");
        return;
    }

    try {
      setIsLoading(true);
      await login(email.trim(), password);
    } catch (error) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/wrong-password" ||
        error.code === "auth/user-not-found"
      ) {
        Alert.alert(
          "Login Failed",
          "Incorrect email or password. Please try again."
        );
      } else {
        Alert.alert("Login Failed", error.message || "Something went wrong.");
      }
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
        <Text style={styles.title}>Saffron Marketplace Login</Text>
        <Text style={styles.subtitle}>Sign in to browse and manage listings.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, styles.passwordInput]}
            placeholder="Enter your password"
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
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>Log In</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.signupText}>
            Don't have an account? Sign up!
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
  loginButton: {
    backgroundColor: "#FF8400",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  loginButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
  signupText: {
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
  },
});