import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";

import { Button } from "@/components/button";
import { supabase } from "@/utils/supabase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignup() {
    if (!email.trim() || !password) {
      return Alert.alert("Campos obrigatórios", "Informe seu e-mail e senha.");
    }

    if (password.length < 6) {
      return Alert.alert("Senha muito curta", "Use pelo menos 6 caracteres.");
    }

    setIsSubmitting(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    setIsSubmitting(false);

    if (error) {
      return Alert.alert("Não foi possível criar a conta", error.message);
    }

    if (!data.session) {
      Alert.alert("Confira seu e-mail", "Enviamos um link para confirmar seu cadastro.");
    }
  }

  return (
    <View className="flex-1 justify-center px-6">
      <Text className="text-lime-400 text-3xl font-heading">Cadastro</Text>
      <Text className="text-white text-2xl font-heading mt-2">Crie sua conta</Text>
      <Text className="text-slate-400 font-body mt-2 mb-8">Use seu e-mail para começar a fazer pedidos.</Text>

      <TextInput className="h-14 bg-slate-800 rounded-md px-4 text-white font-body mb-3" placeholder="E-mail" placeholderTextColor="#94a3b8" autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput className="h-14 bg-slate-800 rounded-md px-4 text-white font-body mb-6" placeholder="Senha (mínimo 6 caracteres)" placeholderTextColor="#94a3b8" secureTextEntry autoComplete="new-password" value={password} onChangeText={setPassword} onSubmitEditing={handleSignup} />

      <Button onPress={handleSignup} disabled={isSubmitting} className="h-14">
        <Button.Text>{isSubmitting ? "Criando conta..." : "Criar conta"}</Button.Text>
      </Button>

      <Link href="/login" asChild>
        <Pressable className="mt-7">
          <Text className="text-slate-300 text-center font-body">Já possui uma conta? <Text className="text-lime-400 font-heading">Entrar</Text></Text>
        </Pressable>
      </Link>
    </View>
  );
}
