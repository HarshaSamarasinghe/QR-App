import { useAuth } from "@/context/AuthContext";
import { Link, Redirect } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import TextCustom from "../components/TextCustom";


export default function SignInPage() {
  const { session, signin } = useAuth(); // get signin function from context

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {

    if (email && password) {
      await signin({ email, password });
    } else {
      console.log("Please enter both email and password.");
    }
  };

  // If a session exists, redirect the user to the home page.
  if (session) {
    return <Redirect href="/" />;
  }

  return (
    <View style={styles.container}>
      <View>
        <TextCustom style={styles.headline} fontSize={72}>
          SignIn
        </TextCustom>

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

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Link href="/signup" style={styles.link}>
          <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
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