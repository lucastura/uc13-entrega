import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";

import { Button } from "@/components/button";
import { supabase } from "@/utils/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !password) {
      return Alert.alert("Campos obrigatórios", "Informe seu e-mail e senha.");
    }

    setIsSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setIsSubmitting(false);

    if (error) {
      Alert.alert("Não foi possível entrar", error.message);
    }
  }

  return (
    <View className="flex-1 justify-center px-6">
      <Text className="text-lime-400 text-3xl font-heading">Olá!</Text>
      <Text className="text-white text-2xl font-heading mt-2">Entre na sua conta</Text>
      <Text className="text-slate-400 font-body mt-2 mb-8">Faça login para pedir seu hambúrguer.</Text>

      <TextInput className="h-14 bg-slate-800 rounded-md px-4 text-white font-body mb-3" placeholder="E-mail" placeholderTextColor="#94a3b8" autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput className="h-14 bg-slate-800 rounded-md px-4 text-white font-body mb-6" placeholder="Senha" placeholderTextColor="#94a3b8" secureTextEntry autoComplete="password" value={password} onChangeText={setPassword} onSubmitEditing={handleLogin} />

      <Button onPress={handleLogin} disabled={isSubmitting} className="h-14">
        <Button.Text>{isSubmitting ? "Entrando..." : "Entrar"}</Button.Text>
      </Button>

      <Link href="/signup" asChild>
        <Pressable className="mt-7">
          <Text className="text-slate-300 text-center font-body">Não possui uma conta? <Text className="text-lime-400 font-heading">Cadastre-se</Text></Text>
        </Pressable>
      </Link>
    </View>
  );
}
