import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <Image 
  source={require('../assets/images/logo.png')} 
  style={styles.logo}
/>

      <TextInput placeholder="Digite seu email" style={styles.input} />
      <TextInput placeholder="Digite sua senha" secureTextEntry style={styles.input} />

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('Main')}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );

}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  logo: {width: 180, height: 180, alignSelf: 'center', marginBottom: 20},
  input: { backgroundColor: '#eee', padding: 15, borderRadius: 10, marginBottom: 10 },
  button: { backgroundColor: '#000', padding: 15, borderRadius: 10 },
  buttonText: { color: '#fff', textAlign: 'center' },
  link: { textAlign: 'center', marginTop: 15 }
});