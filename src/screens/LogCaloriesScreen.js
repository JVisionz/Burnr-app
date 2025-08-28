import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../services/firebaseConfig';

const LogCaloriesScreen = () => {
  const [food, setFood] = useState('');
  const [calories, setCalories] = useState('');

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) return Alert.alert('Error', 'No user signed in.');

    try {
      await addDoc(collection(db, 'users', user.uid, 'calorieLogs'), {
        food,
        calories: parseInt(calories),
        timestamp: Timestamp.now()
      });

      setFood('');
      setCalories('');
      Alert.alert('Success', 'Entry saved!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Could not save entry.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Log Your Calories</Text>

      <TextInput
        style={styles.input}
        placeholder="Food"
        value={food}
        onChangeText={setFood}
      />
      <TextInput
        style={styles.input}
        placeholder="Calories"
        value={calories}
        onChangeText={setCalories}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Entry</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: '600', marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 15, borderRadius: 5 },
  button: { backgroundColor: '#fdbb30', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#003865', fontWeight: 'bold' },
});

export default LogCaloriesScreen;
