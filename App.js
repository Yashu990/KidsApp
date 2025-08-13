import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainLogin from './component/MainLogin';
import HomePage from './component/HomePage';
import SeeContent from './component/SeeContent';
import RhymeBook from './component/RhymeBook';
import SecondRhymes from './component/SecondRhymes';
import ThireRhyme from './component/ThireRhyme';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        {/* First page is Login */}
        <Stack.Screen 
          name="Login" 
          component={MainLogin} 
          options={{ title: 'Login' }} 
        />
        
        {/* Second page */}
        <Stack.Screen 
          name="HomePage" 
          component={HomePage} 
          options={{ title: 'Home' }} 
        />
        {}
        <Stack.Screen
        name ="SeeContent"
        component={SeeContent}
        options={{ title: 'Content' }}
        />
        {}
        <Stack.Screen
        name="RhymeBook"
        component={RhymeBook}/>
        {}
        <Stack.Screen
        name ="SecondRhymes"
        component={SecondRhymes}
        />
        {}
        <Stack.Screen
        name="ThireRhyme"
        component={ThireRhyme}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
