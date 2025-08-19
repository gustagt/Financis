
import { useState, useEffect } from "react"
import { View, Text, StyleSheet } from "react-native"
import "react-native-url-polyfill/auto"
import type { Session } from "@supabase/supabase-js"

import Auth from "../pages/login"

export default function App() {

  return (
    <View style={styles.container}>
      
        <Auth />
    
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loggedInContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  userEmail: {
    fontSize: 16,
    marginBottom: 5,
  },
  userId: {
    fontSize: 14,
    color: "#666",
    marginBottom: 30,
  },
  signOutText: {
    color: "#e74c3c",
    fontSize: 16,
    fontWeight: "bold",
  },
})
