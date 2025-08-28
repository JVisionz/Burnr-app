import axios from 'axios';

const API_KEY = 'YOUR_SPOONACULAR_API_KEY';  // Replace with your actual key

const BASE_URL = 'https://api.spoonacular.com';

export const searchFood = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/food/ingredients/search`, {
      params: {
        apiKey: API_KEY,
        query: query,
        number: 10,
      },
    });
    return response.data.results;  // List of matching foods
  } catch (error) {
    console.error('Spoonacular search error:', error);
    throw error;
  }
};

export const getNutritionById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/food/ingredients/${id}/information`, {
      params: {
        apiKey: API_KEY,
        amount: 1,
        unit: 'serving',
      },
    });
    return response.data.nutrition;
  } catch (error) {
    console.error('Nutrition fetch error:', error);
    throw error;
  }
};
