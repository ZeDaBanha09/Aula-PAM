import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

function AppButton({ titulo, onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.botaoTexto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

function ResultCard({ combustivel, descricao }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitulo}>Abasteça com: {combustivel}</Text>
      <Text style={styles.cardDescricao}>{descricao}</Text>
    </View>
  );
}

export default function App() {
  const [etanol, setEtanol] = useState('');
  const [gasolina, setGasolina] = useState('');
  const [resultado, setResultado] = useState(null);

  function calcular() {
    const precoEtanol = parseFloat(etanol);
    const precoGasolina = parseFloat(gasolina);

    const porcentagem = precoEtanol / precoGasolina;

    if (porcentagem < 0.70) {
      setResultado({
        combustivel: 'ETANOL',
        descricao: `O etanol está custando ${(porcentagem * 100).toFixed(1)}% da gasolina.`,
      });
    } else {
      setResultado({
        combustivel: 'GASOLINA',
        descricao: `O etanol está custando ${(porcentagem * 100).toFixed(1)}% da gasolina.`,
      });
    }
  }

  let card = null;

  if (resultado != null) {
    card = (
      <ResultCard
        combustivel={resultado.combustivel}
        descricao={resultado.descricao}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Álcool ou Gasolina?</Text>

      <Image
        source={require('./assets/Posto.png')}
        style={styles.imagem}
      />

      <Text style={styles.label}>Preço do Etanol (R$):</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 3.49"
        keyboardType="numeric"
        value={etanol}
        onChangeText={setEtanol}
      />

      <Text style={styles.label}>Preço da Gasolina (R$):</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 5.59"
        keyboardType="numeric"
        value={gasolina}
        onChangeText={setGasolina}
      />

      <AppButton titulo="VERIFICAR VANTAGEM" onPress={calcular} />

      {card}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#c3bcbc',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    marginTop: 40,
  },
  imagem: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 14,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#000',
    padding: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    borderWidth: 1,
    borderColor: '#0000',
    padding: 14,
    marginTop: 20,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  cardDescricao: {
    fontSize: 14,
  },
});

