import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

const SearchFoodScreen = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const searchFood = async () => {
    try {
      // Example fetch – replace with your actual Spoonacular API logic
      const res = await fetch(`https://api.spoonacular.com/food/ingredients/search?query=${query}&apiKey=c6a3bee171ef4dd7b1f7de80000f94d2`);
      const data = await res.json();
      setResults(data.results);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Search Keto Foods</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a food name"
        value={query}
        onChangeText={setQuery}
      />
      <Button title="Search" onPress={searchFood} />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  resultItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
});

export default SearchFoodScreen;







