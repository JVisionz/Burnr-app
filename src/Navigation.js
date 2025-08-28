import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import LogCaloriesScreen from './screens/LogCaloriesScreen';
import LoginScreen from './screens/LoginScreen';
import ProfileScreen from './screens/ProfileScreen';
import RegisterScreen from './screens/RegisterScreen';
import SearchFoodScreen from './screens/SearchFoodScreen';

const Stack = createNativeStackNavigator(); // ✅ THIS LINE IS ESSENTIAL

const Navigation = () => {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="LogCalories" component={LogCaloriesScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="SearchFood" component={SearchFoodScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;


