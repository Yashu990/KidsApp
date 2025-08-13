import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';

export default function TopProduct() {
    return (
        <View style={styles.container}>
            
            <Text style={styles.title}>Top Learning</Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.main}
            >
                <Image source={require('../assets/cook.png')} style={styles.image} />
                <Image source={require('../assets/nava.png')} style={styles.image} />
                <Image source={require('../assets/bhalu.png')} style={styles.image} />
                <Image source={require('../assets/bhalu.png')} style={styles.image} />
                <Image source={require('../assets/learning.png')} style={styles.image} />
                <Image source={require('../assets/rhymes.png')} style={styles.image} />
            </ScrollView>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 20,
    },
    title: {
        textAlign: 'center',  
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,    
        color: '#333',
    },
    main: {
        flexDirection: 'row',
        gap: 10,
        paddingHorizontal: 8,
    },
    image: {
        height: 150,
        width: 120,
        borderRadius: 8,
    },
});
