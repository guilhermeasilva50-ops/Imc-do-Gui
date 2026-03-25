import { useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [sexo, setSexo] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [lista, setLista] = useState<any[]>([]);

  function calcularIMC() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);
    const imc = p / (a * a);

    let condicao = "";

    if (sexo.toLowerCase() === "feminino") {
      if (imc < 50) condicao = "Abaixo do peso";
      else if (imc <= 60) condicao = "Normal";
      else if (imc <= 70) condicao = "Marginalmente acima";
      else if (imc <= 80) condicao = "Acima do peso";
      else condicao = "Obeso";
    } else {
      if (imc < 20.7) condicao = "Abaixo do peso";
      else if (imc <= 26.4) condicao = "Normal";
      else if (imc <= 27.8) condicao = "Marginalmente acima";
      else if (imc <= 31.1) condicao = "Acima do peso";
      else condicao = "Obeso";
    }

    const novo = {
      id: Date.now().toString(),
      nome,
      sexo,
      peso,
      altura,
      imc: imc.toFixed(2),
      condicao
    };

    setLista([...lista, novo]);

    setNome("");
    setSexo("");
    setPeso("");
    setAltura("");
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
      <Text>Nome:</Text>
      <TextInput value={nome} onChangeText={setNome} />

      <Text>Sexo (masculino/feminino):</Text>
      <TextInput value={sexo} onChangeText={setSexo} />

      <Text>Peso (kg):</Text>
      <TextInput value={peso} onChangeText={setPeso} keyboardType="numeric" />

      <Text>Altura (m):</Text>
      <TextInput value={altura} onChangeText={setAltura} keyboardType="numeric" />

      <Button title="Calcular IMC" onPress={calcularIMC} />

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10 }}>
            <Text>Nome: {item.nome}</Text>
            <Text>Sexo: {item.sexo}</Text>
            <Text>IMC: {item.imc}</Text>
            <Text>Condição: {item.condicao}</Text>
          </View>
        )}
      />
    </View>
  );
}
