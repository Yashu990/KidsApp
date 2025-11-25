import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AdminPortal() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Admin Portal</Text>
            {/* Add admin-specific UI here */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e0e0e0',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '600',
    },
});
