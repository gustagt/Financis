"use client"

import { useEffect, useState } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
  SafeAreaView,
} from "react-native"
import { supabase } from "../../lib/supabase"
import { Input, Button } from "@rneui/themed"
import { styles } from "./styles"
import { validateEmail } from "@/src/lib/utils/validate"
import { useNavigation, useRouter } from "expo-router"

export default function Auth() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [isValid, setIsValid] = useState({
    email: true,
    password: true,
  })


  const router = useRouter()
 

  const validateForm = () => {
    const emailValid = validateEmail(email)
    const passwordValid = password.length >= 6

    setIsValid({
      email: emailValid,
      password: passwordValid,
    })

    return emailValid && passwordValid
  }

  async function signInWithEmail() {
    if (!validateForm()) return

    setLoading(true)
    const { data,error, } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) Alert.alert("Error", error.message)
        if (data.session) return router.push("/home")
    setLoading(false)
  }

//   async function signUpWithEmail() {
//     if (!validateForm()) return

//     setLoading(true)
//     const {
//       data: { session },
//       error,
//     } = await supabase.auth.signUp({
//       email: email,
//       password: password,
//     })

//     if (error) Alert.alert("Error", error.message)
//     if (!session) Alert.alert("Success", "Please check your inbox for email verification!")
//     setLoading(false)
//   }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.keyboardAvoidingView}>
        <View style={styles.logoContainer}>
          <Image source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} style={styles.logo} />
          <Text style={styles.appTitle}>Financis</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Input
              label="Email"
              leftIcon={{ type: "font-awesome", name: "envelope", color: "#666" }}
              onChangeText={(text) => setEmail(text)}
              value={email}
              placeholder="email@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              errorMessage={!isValid.email ? "Please enter a valid email" : ""}
            />
          </View>

          <View style={styles.inputContainer}>
            <Input
              label="Password"
              leftIcon={{ type: "font-awesome", name: "lock", color: "#666" }}
              onChangeText={(text) => setPassword(text)}
              value={password}
              secureTextEntry={true}
              placeholder="Password"
              autoCapitalize="none"
              errorMessage={!isValid.password ? "Password must be at least 6 characters" : ""}
            />
          </View>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          <Button
            title="Sign In"
            disabled={loading}
            onPress={signInWithEmail}
            buttonStyle={styles.signInButton}
            titleStyle={styles.buttonTitle}
            disabledStyle={styles.disabledButton}
          />

          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => { }} disabled={loading}>
              <Text style={styles.signUpLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

