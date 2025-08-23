import { useAuth } from "@/context/AuthContext";
import { Link, Redirect } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { ID } from "react-native-appwrite";
import TextCustom from "../components/TextCustom";


export default function SignUpPage() {
  const { session, signup } = useAuth(); // get signup function from context

  const [fullname, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  const handleSignup = async () => {
    // Basic validation to ensure all fields are filled
    if (!fullname || !email || !password || !confirmPassword) {
      console.log("Please fill in all fields.");
      return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      console.log("Passwords do not match.");
      return;
    }

    // You can generate a unique ID using Appwrite's built-in ID.unique()
    const userId = ID.unique();

    // The issue was here: 'name' was undefined, changed to 'fullname'
    await signup({ userId, name: fullname, email, password });
  };

  // If a session exists, redirect the user to the home page.
  if (session) {
    return <Redirect href="/" />;
  }

  return (
    <View style={styles.container}>
      <View>
        <TextCustom style={styles.headline} fontSize={72}>
          Sign Up
        </TextCustom>

        <TextCustom>Name:</TextCustom>
        <TextInput
          placeholder="Enter your name..."
          style={styles.input}
          value={fullname}
          onChangeText={setName}
          autoCapitalize="words" // Changed to capitalize words
        />
        <TextCustom>Email:</TextCustom>
        <TextInput
          placeholder="Enter your email..."
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextCustom>Password:</TextCustom>
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TextCustom>Confirm Password:</TextCustom>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>

        <Link href="/signin" style={styles.link}>
          <Text style={styles.linkText}>Already have an account? Sign In</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  headline: { textAlign: "center", marginTop: -100, marginBottom: 50, fontWeight: "700", fontStyle: "italic" },
  input: { borderWidth: 1, borderRadius: 10, padding: 10, marginTop: 10, marginBottom: 10, borderColor: "grey" },
  button: { backgroundColor: "black", padding: 12, borderRadius: 6, alignItems: "center", marginTop: 10 },
  buttonText: { color: "white", fontSize: 18 },
  link: { marginTop: 20, alignItems: "center" },
  linkText: { color: "black", fontSize: 16, textDecorationLine: "underline" },
});