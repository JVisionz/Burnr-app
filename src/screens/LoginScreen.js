import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { signIn } from '../services/authService';


const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  const handleLogin = async () => {
    try {
      const user = await signIn(email, password);
      Alert.alert("Welcome Back", `Signed in as ${user.user.email}`);
      navigation.replace('Home');
    } catch (error) {
      Alert.alert("Login Error", error.message);
    }
  };

 return (
  <View style={styles.container}>
    <Image
      source={require('../../assets/images/burnr_logo.png')}
      style={styles.logo}
      resizeMode="contain"
    />


      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        autoCapitalize="none"
        onChangeText={setEmail}
        placeholderTextColor="#888"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        placeholderTextColor="#888"
      />

<TouchableOpacity style={styles.button} onPress={handleLogin}>
  <Text style={styles.buttonText}>Sign In</Text>
</TouchableOpacity>

<TouchableOpacity onPress={() => navigation.navigate('Register')}>
  <Text style={styles.linkText}>Need an account? Register</Text>
</TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#007ac1'
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20
  },
  title: { 
    fontSize: 24, 
    marginBottom: 20 
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#fdbb30',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    backgroundColor: 'white'
  },

button: {
  backgroundColor: '#fdbb30',
  padding: 12,
  borderRadius: 8,
  alignItems: 'center',
  width: '100%',
  marginBottom: 10,
  elevation: 3, // Android shadow
  shadowColor: '#000', // iOS shadow
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
},

buttonText: {
  color: '#003865',
  fontWeight: 'bold',
  fontSize: 16
},
linkText: {
  color: '#ffffff',
  textDecorationLine: 'underline',
  marginTop: 10
}

});

export default LoginScreen;

