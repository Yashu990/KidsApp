import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainLogin from './component/MainLogin';
import HomePage from './component/HomePage';
import SeeContent from './component/SeeContent';
import RhymeBook from './component/RhymeBook';
import SecondRhymes from './component/SecondRhymes';
import ThireRhyme from './component/ThireRhyme';
import SelectPortal from './component/SelectPortal';
import StudentPortal from './component/StudentPortal';
import ParentPortal from './component/ParentPortal';
import AdminPortal from './component/AdminPortal';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SelectPortal">
        <Stack.Screen
          name="SelectPortal"
          component={SelectPortal}
          options={{ title: 'Select Portal' }}
        />
        <Stack.Screen
          name="Login"
          component={MainLogin}
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          name="HomePage"
          component={HomePage}
          options={{ title: 'Home' }}
        />
        <Stack.Screen
          name="SeeContent"
          component={SeeContent}
          options={{ title: 'Content' }}
        />
        <Stack.Screen
          name="RhymeBook"
          component={RhymeBook}
          options={{ title: 'Rhyme Book' }}
        />
        <Stack.Screen
          name="SecondRhymes"
          component={SecondRhymes}
          options={{ title: 'Second Rhymes' }}
        />
        <Stack.Screen
          name="ThireRhyme"
          component={ThireRhyme}
          options={{ title: 'Third Rhyme' }}
        />
        <Stack.Screen
          name="StudentPortal"
          component={StudentPortal}
          options={{ title: 'Student Portal' }}
        />
        <Stack.Screen
          name="ParentPortal"
          component={ParentPortal}
          options={{ title: 'Parent Portal' }}
        />
        <Stack.Screen
          name="AdminPortal"
          component={AdminPortal}
          options={{ title: 'Admin Portal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
