// import { StatusBar } from 'expo-status-bar';
// import { Text, TextInput, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { stylesLogin } from "./src/styles/stylesLogin.js"
// import { ImageBackground } from 'react-native-web';
import { useState } from 'react';

import Inicio from "./src/pages/Inicio.js"
import Cadastrar from "./src/pages/Cadastrar.js"
import Login from "./src/pages/Login.js"

const Stack = createNativeStackNavigator()

export default function App() {
 const [nome, setNome] = useState('')

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login}/>
        <Stack.Screen name="Cadastrar" component={Cadastrar}/>
        <Stack.Screen name="Inicio" component={Inicio}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}




