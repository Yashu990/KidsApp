import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons, MaterialIcons, Entypo } from '@expo/vector-icons';

const styles = StyleSheet.create({
  bottomTab: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#222',
    marginBottom:-18,
    height: 60,
    paddingHorizontal: 20,
  },
});

export default function Footer () {
  return (
    <View style={styles.bottomTab}>
            <TouchableOpacity><Ionicons name="home" size={24} color="white" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="people" size={24} color="white" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="add-circle" size={24} color="white" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="notifications" size={24} color="white" /></TouchableOpacity>
            <TouchableOpacity><Ionicons name="briefcase" size={24} color="white" /></TouchableOpacity>
          </View>
  );
}