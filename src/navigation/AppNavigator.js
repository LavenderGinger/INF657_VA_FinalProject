import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthContext } from "../context/AuthContext";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import ItemDetails from "../pages/ItemDetails";
import AddItem from "../pages/AddItem";
import MyListings from "../pages/MyListings";
import EditItem from "../pages/EditItem";
import Profile from "../pages/Profile";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Signup" component={Signup} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="ItemDetails" component={ItemDetails} />
            <Stack.Screen name="AddItem" component={AddItem} />
            <Stack.Screen name="MyListings" component={MyListings} />
            <Stack.Screen name="EditItem" component={EditItem} />
            <Stack.Screen name="Profile" component={Profile} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}