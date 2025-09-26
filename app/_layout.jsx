import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator, Text } from "react-native";

export default function RootLayout() {
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const userIsLoggedIn = true; 
      setIsLoggedIn(userIsLoggedIn);

      setCheckingAuth(false);
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!checkingAuth) {
      if (isLoggedIn) {
        router.replace("/");       // home
      } else {
        router.replace("/login");  // login
      }
    }
  }, [checkingAuth, isLoggedIn]);

  if (checkingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "black" }}>
        <Text style={{ color: "white" }}>Logging In</Text>
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
