// @ts-nocheck
import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Linking,
} from 'react-native';

export default function SecondRhymes() {
    const handleWatchVideo = () => {
        // Replace with the actual video URL when available
        Linking.openURL('https://www.youtube.com/watch?v=exampleSecondRhymes');
    };
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>🌈 RainBow Rhymes</Text>
            <Image source={require('../assets/Rhymes2.png')} style={styles.image} />
            <Text style={styles.description}>
                When raindrops fall and sunbeams peek,
                A colorful wonder, we all seek.
                Across the clouds, a vibrant sweep,
                A rainbow arches, secrets to keep.
                First, there's red, like apples so round,
                Then orange hues that gently astound.
                Yellow shines, a happy bright ray,
                Followed by green, where the meadows lay.
                Blue like the ocean, deep and wide,
                Indigo next, where shadows hide.
                And violet last, a lovely grace,
                A painted smile across the sky's face.
                A magical ribbon, a colorful arc,
                Appearing quickly, leaving its mark.
                A sign of hope, a gentle gleam,
                A beautiful, watercolor dream.
                From tiny drops, a spectrum grows,
                A whispered promise, everyone knows.
                So lift your eyes when showers cease,
                And find the beauty, bringing you peace.
            </Text>
            <TouchableOpacity style={styles.videoButton} onPress={handleWatchVideo}>
                <Text style={styles.videoButtonText}>▶️ Watch Rhymes Video</Text>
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