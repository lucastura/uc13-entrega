import { Redirect, Slot, useSegments } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

import { Loading } from "@/components/loading";
import { AuthProvider, useAuth } from "@/providers/auth-provider";

export default function Layout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return <Loading />;
  }

  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const isAuthRoute = segments[0] === "login" || segments[0] === "signup";

  if (isLoading) return <Loading />;
  if (!session && !isAuthRoute) return <Redirect href="/login" />;
  if (session && isAuthRoute) return <Redirect href="/" />;

  return (
    <SafeAreaView className="bg-slate-900 flex-1">
      <Slot />
    </SafeAreaView>
  );
}
