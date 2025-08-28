import { useNavigation } from '@react-navigation/native';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../services/firebaseConfig';


const HomeScreen = () => {
  const [userEmail, setUserEmail] = useState('');
  const [calorieGoal, setCalorieGoal] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserEmail(user.email);
      fetchGoal(user.uid);
    }
  }, []);

  const fetchGoal = async (uid) => {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const userData = docSnap.data();
      setCalorieGoal(userData.goal || 'Not set');
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome back,</Text>
      <Text style={styles.email}>{userEmail}</Text>
      <Text style={styles.date}>{getTodayDate()}</Text>
      <Text style={styles.goal}> Daily Goal: {calorieGoal}</Text>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SearchFoods')}>
  <Text style={styles.buttonText}>Search Foods</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('LogCalories')}>
  <Text style={styles.buttonText}>Log Calories</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('EditGoal')}>
  <Text style={styles.secondaryText}>Edit Goal / Logout</Text>
</TouchableOpacity>
</View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center', backgroundColor: '#fff' },
  heading: { fontSize: 24, fontWeight: '600' },
  email: { fontSize: 18, marginBottom: 10, color: '#007AFF' },
  date: { fontSize: 16, marginBottom: 20 },
  goal: { fontSize: 20, fontWeight: '500', marginTop: 10 },
});

export default HomeScreen;