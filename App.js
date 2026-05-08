import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Image
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("");
  const [informacoes, setInformacoes] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarNome() {
    //validação básica
    if (!nome) {
      Alert.alert("Nome deve ser obrigatório");
      return;
    }

    setInformacoes(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`);
      const dados = await resposta.json();

      if (!resposta.ok) {
        Alert.alert("Pokémon não encontrado");
        return;
      }

      setInformacoes(dados);
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível conectar. Verifique sua internet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Busca Pokémon</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do pokémon"
        value={nome}
        onChangeText={setNome}
        keyboardType="default"
      />

      <TouchableOpacity style={styles.botao} onPress={buscarNome}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#1565C0"
          style={{ marginTop: 24 }}
        />
      )}

      {informacoes && (
        <View style={styles.resultado}>
          <Text style={styles.item}>Nome: {informacoes.name}</Text>
          <Text style={styles.item}>Altura: {informacoes.height}</Text>
          <Text style={styles.item}>Peso: {informacoes.weight}</Text>
          <Text style={styles.item}>Tipo: {informacoes.types[0].type.name}</Text>
          <Image source={{ uri: informacoes.sprites.front_default}}style={{ width: 100, height: 100}}/>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fffcf4",
    padding: 24,
    paddingTop: 80,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
    color: "#ff90ac",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d8d8d8",
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  botao: {
    backgroundColor: "#ff90ac",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultado: {
    marginTop: 32,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#ff90ac",
    gap: 8,
  },
  item: {
    fontSize: 16,
    color: "#333",
  },
});
