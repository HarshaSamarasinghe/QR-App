import { Platform } from "react-native";
import { Account, Client } from "react-native-appwrite";

// Initialize the Appwrite client with environment variables
// All environment variables used in a client-side Expo app MUST be prefixed with EXPO_PUBLIC_
const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);

// Set the platform (bundle ID) based on the current OS
switch (Platform.OS) {
  case 'android':
    // Use the Android bundle ID
    client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_ANDROID_BUNDLE_ID);
    break;
  case 'ios':
    // Use the iOS bundle ID
    client.setPlatform(process.env.EXPO_PUBLIC_APPWRITE_BUNDLE_ID);
    break;

  default:
    console.log("Unknown platform, skipping platform configuration.");
}

// Create an Account service instance from the client
const account = new Account(client);

// Export the account service for use in other files
export { account };

