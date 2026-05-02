import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Criar conta</Text>

      <TextInput placeholder="email@dominio.com" style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Main')}>
        <Text style={styles.buttonText}>Continuar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#eee', padding: 15, borderRadius: 10, marginBottom: 10 },
  button: { backgroundColor: '#000', padding: 15, borderRadius: 10 },
  buttonText: { color: '#fff', textAlign: 'center' }
});