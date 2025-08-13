import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function SecondRhymes() {

    return (
        <View>
            <Text style={styles.title}>RainBow Rhymes</Text>
            <Image source={require('../assets/Rhymes2.png')} style={styles.image} />
            <Text style={styles.description}>
                When raindrops fall and sunbeams peek,
                A colorful wonder, we all seek.
                Across the clouds, a vibrant sweep,
                A rainbow arches, secrets to keep.

                First, there’s red, like apples so round,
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
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
    image: {
        width: '100%',
        height: 350,
        resizeMode: 'cover',
        borderRadius: 10,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        marginHorizontal: 20,
        marginTop: 10,
    },
});