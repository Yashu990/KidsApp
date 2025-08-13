import React from 'react';
import {useNavigation} from '@react-navigation/native';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function App() {
 let navigation=useNavigation()
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>KidsWorld</Text>
        <Text style={styles.heading}>Sign in</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign in with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign in with Apple ID</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign in with Facebook</Text>
        </TouchableOpacity>

        <TextInput style={styles.input} placeholder="Email or Phone" placeholderTextColor="#ccc" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#ccc" secureTextEntry />

        <Text style={styles.remember}>☑ Remember me</Text>
        <Text style={styles.forgot}>Forgot password?</Text>

        <TouchableOpacity style={styles.continueBtn}>
          <Text style={styles.continueText} onPress={()=>navigation.navigate('HomePage',{})}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#add8e6', // light blue background
    justifyContent: 'center',
    width: '100%',
  },
  content: {
    flex: 1,
    backgroundColor: '#000', 
    padding: 24,
    justifyContent: 'center',
  },
  logo: {
    color: '#3b82f6',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  heading: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    borderColor: '#333',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 12,
    marginVertical: 6,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#222',
    color: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 6,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  remember: {
    color: '#fff',
    fontSize: 14,
    marginVertical: 8,
  },
  forgot: {
    color: '#3b82f6',
    textAlign: 'left',
    marginBottom: 16,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  continueBtn: {
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    paddingVertical: 14,
    marginTop: 10,
  },
  continueText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
