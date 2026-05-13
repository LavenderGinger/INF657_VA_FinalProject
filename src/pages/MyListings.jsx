import React, { useContext, useEffect, useState } from "react";
import { View, Text, SafeAreaView, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { collection, query, orderBy, where, onSnapshot } from "firebase/firestore";
import { useFocusEffect } from "@react-navigation/native";
import { db } from "../../firebase";
import { AuthContext } from "../context/AuthContext";
import ItemCard from "../components/ItemCard";

export default function MyListings({ navigation }) {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
        if (!user?.uid) {
        setLoading(false);
        setItems([]);
        return;
        }

        setLoading(true);
        setItems([]);

        const q = query(
        collection(db, "items"),
        where("sellerId", "==", user.uid),
        orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
            const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            }));
            setItems(data);
            setLoading(false);
        },
        (error) => {
            console.log("Error loading the listings:", error);
            setLoading(false);
        }
        );

        return () => unsubscribe();
    }, [user?.uid])
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Listings:</Text>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#FF8400" />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCard
              item={item}
              onPress={() => navigation.navigate("ItemDetails", { item })}
            />
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>You have not listed any items yet.</Text>
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("AddItem")}
      >
        <Text style={styles.addButtonText}>+ Add Item</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faeed0",
    padding: 20,
  },
  title: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#000080",
    marginBottom: 16,
  },
  list: {
    paddingBottom: 90,
  },
  loadingBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    color: "#6B7280",
  },
  addButton: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#FF8400",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  addButtonText: {
    color: "#000",
    fontWeight: "700",
  },
  backButton: {
    marginTop: 4,
    alignSelf: "auto",
    paddingVertical: 10,
    paddingHorizontal: 4,
    paddingBottom: 25,
  },
  backButtonText: {
    color: "#FF8400",
    fontWeight: "700",
  },
});