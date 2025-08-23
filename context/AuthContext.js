import { createContext, useContext, useEffect, useState } from "react";
import { SafeAreaView, Text } from "react-native";
import { account } from "../lib/appwriteConfig";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  // Use a nullable state for `session` and `user`
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null); 
  const [user, setUser] = useState(null);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    await checkAuth();
  }

  const checkAuth = async () => {
    try {
      const responseSession = await account.getSession("current");
      setSession(responseSession);

      const responseUser = await account.get();
      setUser(responseUser);
    } catch (error) {
      // Catching the error means no session exists, which is expected for logged-out users.
      // Do nothing, as `session` and `user` are already null.
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const signin = async ({ email, password }) => {
    setLoading(true);
    try {
      const responseSession = await account.createEmailPasswordSession(email, password);
      setSession(responseSession);

      const responseUser = await account.get();
      setUser(responseUser);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  
  // NEW: signup function that accepts `name`
  const signup = async ({ userId, name, email, password }) => {
    setLoading(true);
    try {
      // Create a new user account with a unique ID and the user's name
      const newUser = await account.create(userId, email, password, name);
      console.log("User created:", newUser);

      // After creation, log in the user immediately
      const responseSession = await account.createEmailPasswordSession(email, password);
      setSession(responseSession);

      const responseUser = await account.get();
      setUser(responseUser);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  const signout = async () => {
    setLoading(true);
    try {
      await account.deleteSession("current");
      setSession(null);
      setUser(null);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  const contextData = { session, user, signin, signout, signup, loading };

  return (
    <AuthContext.Provider value={contextData}>
      {loading ? (
        <SafeAreaView>
          <Text>Loading...</Text>
        </SafeAreaView>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { AuthContext, AuthProvider, useAuth };
