import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { signUp } from '../services/authService';
import { saveProfile } from '../services/firestoreService';




const RegisterScreen = () => {
  const navigation = useNavigation(); //Moved inside the component
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  

  const handleRegister = async () => {
    try {
      const user = await signUp(email, password);
      console.log("User signed in:", user.user);

      await saveProfile(user.user.uid, {
        email,
        goal: "1800"
      });

      console.log('Registered and saved profile!');
      Alert.alert("Success", "Account created!");

      // Clear the form fields after success
      setEmail('');
      setPassword('');

      navigation.navigate('Login');
      
    } catch (error) {
      Alert.alert("Error", error.message);
      console.error("Error during registration:", error);
    }
  };

return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={60}
  >
    <ScrollView contentContainerStyle={styles.container}>
     
      <Image
        source={require('../../assets/images/burnr_logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Register</Text>

    <TextInput
      style={styles.input}
      placeholder="Enter your email"
      placeholderTextColor="#888"
      value={email}
      autoCapitalize="none"
      onChangeText={setEmail}
/>

<TextInput
      style={styles.input}
      placeholder="Enter your password"
      placeholderTextColor="#888"
      value={password}
      secureTextEntry
      onChangeText={setPassword}
/>


      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </ScrollView>
  </KeyboardAvoidingView>
);
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007ac1',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20
  },
  title: {
    fontSize: 24,
    color: 'white',
    marginBottom: 20
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#fdbb30',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#fdbb30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    marginTop: 10
  },
  buttonText: {
    color: '#003865',
    fontWeight: 'bold',
    fontSize: 16
  },


backButtonText: {
  color: '#fff',
  fontSize: 16,
}

});


export default RegisterScreen;

