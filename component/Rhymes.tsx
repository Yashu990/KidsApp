import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Rhymes() {
    let navigation = useNavigation()
    return (
        <View style={styles.container}>

            <Text style={styles.title}>Rhymes Learning</Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.main}
            >
                <TouchableOpacity onPress={() => navigation.navigate('RhymeBook', {})} >  <Image source={require('../assets/Rhymes1.png')} style={styles.image} /> </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('SecondRhymes', {})} > <Image source={require('../assets/Rhymes2.png')} style={styles.image} /> </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('ThireRhyme', {})}> <Image source={require('../assets/Rhymes4.png')} style={styles.image} /></TouchableOpacity>
                <Image source={require('../assets/Rhymes4.png')} style={styles.image} />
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
