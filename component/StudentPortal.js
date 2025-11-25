import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function StudentPortal() {
    const navigation = useNavigation();
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>👩‍🎓 Student Portal</Text>
            <Text style={styles.subtitle}>Welcome! Explore your learning resources.</Text>
            {/* Placeholder for future content */}
            <View style={styles.placeholderBox}>
                <Text style={styles.placeholderText}>📚 Your courses will appear here.</Text>
            </View>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backButtonText}>← Back to Home</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#e8f4fd',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 10,
        color: '#333',
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 20,
        color: '#555',
    },
    placeholderBox: {
        width: '100%',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 12,
        elevation: 2,
        marginBottom: 30,
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 16,
        color: '#777',
    },
    backButton: {
        backgroundColor: '#4a90e2',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 25,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
