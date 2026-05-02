import "./styles/global.css";
import { useState } from "react";
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function App() {
  const [price, setPrice] = useState("");
  const [name, setName] = useState("");
  const [barcode, setBarcode] = useState("");

  // Melhoria 1: Formatação brasileira
  const formatPrice = (value: string) => {
    if (!value) return "R$ 0,00";

    const numericValue = value.replace(/\D/g, "");
    if (!numericValue) return "R$ 0,00";

    const number = Number(numericValue) / 100;

    return number.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        className="flex-1 bg-teal-900 px-4 pt-10"
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full max-w-md self-center">

          <Image
            source={require("./assets/react-icon.png")}
            className="w-24 h-24 rounded-full border-4 border-white opacity-70 mb-6 self-center"
          />

          <Text className="text-2xl font-bold text-white mb-6 text-center">
            Cadastro de Produto
          </Text>

          {/* Melhoria 3: Nome do produto */}
          <TextInput
            className="w-full border border-green-200 rounded-lg px-4 py-4 mb-4 bg-white text-black"
            placeholder="Nome do produto"
            value={name}
            onChangeText={setName}
          />

          {/* Melhoria 3: Código de barras */}
          <TextInput
            className="w-full border border-green-200 rounded-lg px-4 py-4 mb-4 bg-white text-black"
            placeholder="Código de barras"
            value={barcode}
            onChangeText={setBarcode}
          />

          {/* Simulação do leitor de código de barras */}
          <TouchableOpacity
            className="bg-yellow-400 rounded-lg px-6 py-3 mb-4"
            onPress={() => {
              setBarcode("123456789");
            }}
          >
            <Text className="text-black text-center font-semibold">
              Simular leitura do código
            </Text>
          </TouchableOpacity>

          {/* Melhoria 1: Input de preço */}
          <TextInput
            className="w-full border border-green-200 rounded-lg px-4 py-4 mb-4 bg-white text-black"
            placeholder="Digite o preço"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          {/* Preço formatado */}
          <Text className="text-white text-lg mb-4 text-center">
            {formatPrice(price)}
          </Text>

          <TouchableOpacity className="bg-white rounded-lg px-6 py-3">
            <Text className="text-teal-600 text-base font-semibold text-center">
              Enviar
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}