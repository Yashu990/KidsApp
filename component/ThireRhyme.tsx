import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function ThireRhyme() {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Thire Rhymes</Text>
            <Image source={require('../assets/Rhymes4.png')} style={styles.image} />
            <Text style={styles.description}>
                In a world of gray and gentle showers,
                A little girl with magical powers,
                She held a bright umbrella, red and bold,
                A story of courage waiting to be told.

                Pitter-patter went the dancing rain,
                Washing away all sorrow and pain.
                Under her shield, a sunny space,
                A happy smile upon her face.

                The raindrops bounced and splashed and skipped,
                As she twirled and twirled, with hands a-gripped.
                Her little boots, a vibrant yellow pair,
                Kicking puddles without a care.

                The wind might howl and clouds might frown,
                But she was the queen of the rainy town.
                Her bright umbrella, a cheerful dome,
                A little sanctuary, a walking home.

                She sang a song to the falling dew,
                A melody so fresh and new.
                With every step, a watery sound,
                The happiest girl for miles around.

                She wasn't afraid of the stormy day,
                For her umbrella chased the gloom away.
                It was a beacon, a hopeful light,
                Making everything feel warm and bright
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        padding: 10, 
        height: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
        borderRadius: 10,
    },
    description: {
        fontSize: 14,
        textAlign: 'center',
        marginHorizontal: 20,
        marginTop: 5,
    },
});