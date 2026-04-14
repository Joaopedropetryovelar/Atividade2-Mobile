import { StyleSheet, Text, View,Button,TextInput, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './Screens/Login';
import estoque from './Screens/estoque';


export default function App() {
 const stack=createNativeStackNavigator();

    return(
    
      <NavigationContainer>
        <stack.Navigator>
          <stack.Screen name="login" component={Login}/>
          <stack.Screen name="home" component={estoque}/>
        </stack.Navigator>
      </NavigationContainer>
      
    );
}
