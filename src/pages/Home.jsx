import React, { useEffect, useState, useContext } from "react";
import { View, Text, SafeAreaView, TextInput, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { collection, getDocs, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
import ItemCard from "../components/ItemCard";
import { AuthContext } from "../context/AuthContext";

export default function Home({ navigation }) {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));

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
        console.log("Error listening to items:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const categories = ["All", ...new Set(items.map((item) => item.category).filter(Boolean))];

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.itemName
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Saffron Marketplace</Text>
        <Text style={styles.subtitle}>Browse items for sale:</Text>
        <View style={styles.rowButtons}>

        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("AddItem")}>
            <Text style={styles.fabText}>+ Add Item</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallButton} onPress={() => navigation.navigate("MyListings")}>
            <Text style={styles.smallButtonText}>My Listings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallButton} onPress={() => navigation.navigate("Profile")}>
            <Text style={styles.smallButtonText}>Profile</Text>
        </TouchableOpacity>

        </View>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search by item name"
        value={search}
        onChangeText={setSearch}
      />
    <View style={styles.categoryWrap}>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.categoryRow}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item && styles.categoryTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#FF8400" />
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCard
              item={item}
              onPress={() => navigation.navigate("ItemDetails", { item })}
            />
          )}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No items found.</Text>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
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
    marginTop: 10,
    marginBottom: 16,
  },
  rightButtons: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
    gap: 8,
    marginTop: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  smallButton: {
    backgroundColor: "#FF8400",
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 20,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  smallButtonText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "600",
  },
  fab: {
    backgroundColor: "#FF8400",
    paddingHorizontal: 18,
    paddingVertical: 12,
    minHeight: 20,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  fabText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000080",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 4,
    fontStyle: "italic",
  },
  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  categoryRow: {
    paddingBottom: 12,
    gap: 10,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    minHeight: 30,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  categoryButtonActive: {
    backgroundColor: "#FF8400",
  },
  categoryText: {
    color: "#000",
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 14,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  categoryTextActive: {
    color: "#000",
    fontWeight: "700",
    fontSize: 12,
    lineHeight: 14,
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  list: {
    paddingBottom: 20,
    paddingTop: 5,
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
  categoryWrap: {
    marginBottom: 1,
  },
  rowButtons: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 20,
    marginTop: 15,
  },
});