import React, { useContext, useState } from "react";
import { View, Text, SafeAreaView, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import { AuthContext } from "../context/AuthContext";

export default function AddItem({ navigation }) {
  const { user } = useContext(AuthContext);
  const placeholderImage = "https://media.istockphoto.com/id/1980276924/vector/no-photo-thumbnail-graphic-element-no-found-or-available-image-in-the-gallery-or-album-flat.jpg?s=612x612&w=0&k=20&c=ZBE3NqfzIeHGDPkyvulUw14SaWfDj2rZtyiKv3toItk=";
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (
      !itemName.trim() ||
      !description.trim() ||
      !price.trim() ||
      !category.trim() ||
      !condition.trim() ||
      !location.trim()
    ) {
      Alert.alert("Missing Info", "Please fill out all required fields.");
      return;
    }

    if (isNaN(Number(price))) {
      Alert.alert("Invalid Price", "The price must be a number.");
      return;
    }

    try {
      setLoading(true);
      await addDoc(collection(db, "items"), {
        itemName: itemName.trim(),
        description: description.trim(),
        price: Number(price),
        category: category.trim(),
        condition: condition.trim(),
        location: location.trim(),
        imageUrl: imageUrl.trim() || placeholderImage,
        sellerId: user.uid,
        sellerEmail: user.email,
        createdAt: serverTimestamp(),
      });

      navigation.goBack();
    } catch (error) {
      Alert.alert("Save Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add New Item:</Text>

        <TextInput style={styles.input} placeholder="Item Name" value={itemName} onChangeText={setItemName} />
        <TextInput style={[styles.input, styles.textArea]} placeholder="Description" value={description} onChangeText={setDescription} multiline />
        <TextInput style={styles.input} placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Category" value={category} onChangeText={setCategory} />
        <TextInput style={styles.input} placeholder="Condition" value={condition} onChangeText={setCondition} />
        <TextInput style={styles.input} placeholder="Location" value={location} onChangeText={setLocation} />
        <TextInput style={styles.input} placeholder="Image URL (optional)" value={imageUrl} onChangeText={setImageUrl} autoCapitalize="none" />

            <TouchableOpacity style={styles.saveButton} onPress={handleSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save Item</Text>}
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#faeed0",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#000080",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  saveButton: {
    backgroundColor: "#FF8400",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "700",
  },
  cancelButton: {
    alignItems: "center",
    marginTop: 12,
  },
  cancelText: {
    color: "#FF8400",
    fontWeight: "700",
  },
});