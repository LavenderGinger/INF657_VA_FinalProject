import React, { useContext } from "react";
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Profile({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      Alert.alert("Logout Failed", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Profile</Text>

        <Text style={styles.label}>Logged in as</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back</Text>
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
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: "#000080",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000080",
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 6,
    fontWeight: "600",
  },
  email: {
    fontSize: 18,
    color: "#000",
    marginBottom: 24,
    fontWeight: "700",
  },
  logoutButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  backButton: {
    marginTop: 4,
    alignSelf: "auto",
    paddingVertical: 10,
    paddingHorizontal: 4,
    paddingTop: 15,
  },
  backButtonText: {
    color: "#FF8400",
    fontWeight: "700",
  },
});