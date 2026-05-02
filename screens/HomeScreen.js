import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Boa tarde,</Text>
        <Text style={styles.title}>Bem-vindo ao EcoHood App</Text>

        <View style={styles.cardImpact}>
          <Text style={styles.small}>SEU IMPACTO ESTE MÊS</Text>
          <Text style={styles.big}>12 itens</Text>
        </View>
      </View>

      <Text style={styles.section}>O QUE VOCÊ QUER FAZER?</Text>

      <View style={styles.grid}>
        <TouchableOpacity style={styles.box}>
          <Text>Quero doar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box}>
          <Text>Quero receber</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={() => navigation.navigate('Mapa')}>
          <Text>Pontos de coleta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box}>
          <Text>Descartar item</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#2e7d32', padding: 20 },
  greeting: { color: '#c8e6c9' },
  title: { color: '#fff', fontSize: 20 },
  cardImpact: { backgroundColor: '#388e3c', padding: 15, borderRadius: 10, marginTop: 10 },
  small: { color: '#c8e6c9', fontSize: 12 },
  big: { color: '#fff', fontSize: 22 },
  section: { margin: 15, fontWeight: 'bold' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  box: { width: '45%', backgroundColor: '#e8f5e9', padding: 20, borderRadius: 10, marginBottom: 10 }
});