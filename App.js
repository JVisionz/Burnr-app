import { registerRootComponent } from 'expo';
import Navigation from './src/Navigation';

const App = () => <Navigation />;


export default App;

// This is necessary for Expo to know where your app starts
registerRootComponent(App);
