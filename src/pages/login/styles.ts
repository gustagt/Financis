import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
    },
    keyboardAvoidingView: {
      flex: 1,
      justifyContent: "center",
      padding: 20,
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: 40,
    },
    logo: {
      width: 80,
      height: 80,
      marginBottom: 10,
    },
    appTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#333",
    },
    formContainer: {
      width: "100%",
    },
    inputContainer: {
      marginBottom: 10,
    },
    forgotPassword: {
      alignSelf: "flex-end",
      marginBottom: 20,
    },
    forgotPasswordText: {
      color: "#3498db",
      fontSize: 14,
    },
    signInButton: {
      backgroundColor: "#3498db",
      borderRadius: 8,
      paddingVertical: 12,
    },
    buttonTitle: {
      fontWeight: "bold",
      fontSize: 16,
    },
    disabledButton: {
      backgroundColor: "#b2d6f1",
    },
    signUpContainer: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 20,
    },
    signUpText: {
      color: "#666",
      fontSize: 14,
    },
    signUpLink: {
      color: "#3498db",
      fontWeight: "bold",
      fontSize: 14,
    },
  })
  