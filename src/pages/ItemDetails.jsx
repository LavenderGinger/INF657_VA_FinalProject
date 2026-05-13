import React, { useContext, useState, useCallback } from "react";
import { View, Text, Alert, SafeAreaView, Image, TouchableOpacity, StyleSheet } from "react-native";
import { doc, deleteDoc, getDoc } from "firebase/firestore";
import { CommonActions, useFocusEffect } from "@react-navigation/native";
import { db } from "../../firebase";
import { AuthContext } from "../context/AuthContext";

export default function ItemDetails({ route, navigation }) {
  const { item: initialItem } = route.params;
  const { user } = useContext(AuthContext);

  const [item, setItem] = useState(initialItem);
  const [loading, setLoading] = useState(false);

  const isOwner = user?.uid === item.sellerId;

  useFocusEffect(
    useCallback(() => {
      const loadItem = async () => {
        try {
          setLoading(true);
          const snap = await getDoc(doc(db, "items", initialItem.id));
          if (snap.exists()) {
            setItem({ id: snap.id, ...snap.data() });
          }
        } catch (error) {
          console.log("Error loading item:", error);
        } finally {
          setLoading(false);
        }
      };

      loadItem();
    }, [initialItem.id])
  );

  const handleDelete = () => {
    Alert.alert("Delete Listing", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "items", item.id));
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: "Home" }]
                })
            );
          } catch (error) {
            Alert.alert("Delete Failed", error.message);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={{ uri: item.imageUrl || "https://media.istockphoto.com/id/1980276924/vector/no-photo-thumbnail-graphic-element-no-found-or-available-image-in-the-gallery-or-album-flat.jpg?s=612x612&w=0&k=20&c=ZBE3NqfzIeHGDPkyvulUw14SaWfDj2rZtyiKv3toItk=" }}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.title}>{item.itemName}</Text>
        <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>

        <Text style={styles.label}>Description:</Text>
        <Text style={styles.text}>{item.description}</Text>

        <Text style={styles.label}>Category:</Text>
        <Text style={styles.text}>{item.category}</Text>

        <Text style={styles.label}>Condition:</Text>
        <Text style={styles.text}>{item.condition}</Text>

        <Text style={styles.label}>Location:</Text>
        <Text style={styles.text}>{item.location}</Text>

        <Text style={styles.label}>Seller:</Text>
        <Text style={styles.text}>{item.sellerEmail}</Text>

        <View style={styles.buttonRow}>
          {isOwner ? (
            <>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => navigation.navigate("EditItem", { item })}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.contactButton}
              onPress={() => Alert.alert("Seller Info", item.sellerEmail)}
            >
              <Text style={styles.buttonText}>Contact Seller.</Text>
            </TouchableOpacity>
          )}
        </View>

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
    backgroundColor: "#F5F7FA",
  },
  image: {
    width: "100%",
    height: 260,
    backgroundColor: "#faeed0",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: -18,
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000080",
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FF8400",
    marginTop: 6,
    marginBottom: 16,
  },
  label: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
  },
  text: {
    marginTop: 4,
    fontSize: 16,
    color: "#111827",
    lineHeight: 22,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
    flexWrap: "wrap",
  },
  editButton: {
    backgroundColor: "#FF8400",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  deleteButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  contactButton: {
    backgroundColor: "#059669",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  backButton: {
    marginTop: 4,
    alignSelf: "auto",
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  backButtonText: {
    color: "#FF8400",
    fontWeight: "700",
  },
});