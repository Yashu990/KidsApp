// @ts-nocheck
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';

export default function RhymeBook() {
    const handleWatchVideo = () => {
        // Replace with actual video URL when available
        Linking.openURL('https://www.youtube.com/watch?v=exampleRhymeBook');
    };
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>📖 Rhyme Book</Text>
            <Image source={require('../assets/rhyme-book.png')} style={styles.image} />
            <Text style={styles.description}>
                In a garden green and bright,
                Lived a little bug, a funny sight!
                He had tiny wings so sheer,
                And loved to whisper in your ear.

                (Image: A cute, green bug with small, transparent wings hovering near a large, colorful flower in a sunny garden.)

                One sunny morning, warm and mild,
                He met a friendly caterpillar, wild!
                The caterpillar munching on a leaf,
                Said, "Hello there, so nice and brief!"
                The bug then saw a busy bee,
                Flying quickly, happy and free.
                Collecting nectar, sweet and gold,
                A story of the sunshine told.
                As the day went on its way,
                They played together, come what may.
                The bug, the bee, the caterpillar small,
                Having fun in the garden, that's all!
            </Text>
            <TouchableOpacity style={styles.videoButton} onPress={handleWatchVideo}>
                <Text style={styles.videoButtonText}>▶️ Watch Rhyme Video</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#f9fbff',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 20,
        color: '#333',
    },
    image: {
        width: '100%',
        height: 350,
        resizeMode: 'cover',
        borderRadius: 10,
        marginBottom: 20,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        marginHorizontal: 10,
        lineHeight: 24,
        color: '#555',
        marginBottom: 30,
    },
    videoButton: {
        backgroundColor: '#4a90e2',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
    },
    videoButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});