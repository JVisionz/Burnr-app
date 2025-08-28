import { useNavigation } from '@react-navigation/native';
import { getAuth } from 'firebase/auth';
import { collection, getDocs, getFirestore, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { VictoryPie } from 'victory-native';

const dummyData = [
  { id: '1', food: 'Banana', calories: 105 },
  { id: '2', food: 'Grilled Chicken', calories: 250 },
  { id: '3', food: 'Protein Shake', calories: 200 },
];

const CalorieTrackerScreen = () => {
  const [goal, setGoal] = useState(1800);
  const [logs, setLogs] = useState(dummyData); // Replace with real data from DB
  const [caloriesBurned, setCaloriesBurned] = useState(0);
  const [workoutMinutes, setWorkoutMinutes] = useState(0);
  const navigation = useNavigation();

  const totalCalories = logs.reduce((sum, item) => sum + item.calories, 0);
  const remaining = goal - totalCalories;

  const pieData = [
    { x: "Consumed", y: totalCalories },
    { x: "Burned", y: caloriesBurned },
    { x: "Workout (min)", y: workoutMinutes },
  ];

  useEffect(() => {
    const fetchWorkoutData = async () => {
      const db = getFirestore();
      const auth = getAuth();
      const user = auth.currentUser;

      if (!user) return;

      const today = new Date().toISOString().slice(0, 10); // e.g. "2025-08-07"
      const workoutsRef = collection(db, 'users', user.uid, 'workouts');
      const q = query(workoutsRef, where('date', '==', today));
      const snapshot = await getDocs(q);

      let totalBurned = 0;
      let totalMinutes = 0;

      snapshot.forEach((doc) => {
        const data = doc.data();
        totalBurned += data.caloriesBurned || 0;
        totalMinutes += data.workoutMinutes || 0;
      });

      setCaloriesBurned(totalBurned);
      setWorkoutMinutes(totalMinutes);
    };

    fetchWorkoutData();

  const fetchFoodLogs = async () => {
  const db = getFirestore();
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) return;

  const today = new Date().toISOString().slice(0, 10);

  const logsRef = collection(db, 'users', user.uid, 'logs');
  const q = query(logsRef, where('date', '==', today));
  const snapshot = await getDocs(q);

  const foodLogs = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setLogs(foodLogs);
};


  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Calorie Tracker</Text>

      <VictoryPie
        data={pieData}
        colorScale={["#fdbb30", "#007ac1", "#34c759"]}
        innerRadius={50}
        labelRadius={({ innerRadius }) => innerRadius + 20}
        style={{
          labels: { fill: "white", fontSize: 12, fontWeight: "bold" }
        }}
        width={350}
        height={350}
      />

      <Text style={styles.goal}>Daily Goal: {goal} kcal</Text>
      <Text style={styles.consumed}>Consumed: {totalCalories} kcal</Text>
      <Text style={styles.remaining}>Remaining: {remaining} kcal</Text>

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.logItem}>
            {item.food}: {item.calories} kcal
          </Text>
        )}
        style={styles.logList}
      />

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('LogCalories')}
      >
        <Text style={styles.buttonText}>Log New Food</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default CalorieTrackerScreen;

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, alignSelf: 'center' },
  goal: { fontSize: 18, marginBottom: 5 },
  consumed: { fontSize: 18, marginBottom: 5 },
  remaining: { fontSize: 18, marginBottom: 15, color: 'green' },
  logList: { marginBottom: 20 },
  logItem: { fontSize: 16, paddingVertical: 5 },
  button: {
    backgroundColor: '#fdbb30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: '#003865',
    fontWeight: 'bold',
    fontSize: 16
  }
});
