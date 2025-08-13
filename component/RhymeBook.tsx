import { View, Text, Image, StyleSheet,  } from 'react-native';

export default function RhymeBook() {
    
    return (
        <View>
            <Text style={styles.title}>Rhyme Book</Text>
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