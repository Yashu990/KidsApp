import { ScrollView, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import TopProduct from './TopProduct';

export default function Content() {
    let navigation = useNavigation()
    return (
        <View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.main}
            >
                <TouchableOpacity onPress={() => navigation.navigate('SeeContent', {})} > <Image source={require('../assets/games.png')} style={styles.image} /> </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('SeeContent', {})} >  <Image source={require('../assets/learning.png')} style={styles.image} /> </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('SeeContent', {})} >  <Image source={require('../assets/rhymes.png')} style={styles.image} /> </TouchableOpacity>
                <Image source={require('../assets/games.png')} style={styles.image} />
                <Image source={require('../assets/learning.png')} style={styles.image} />
                <Image source={require('../assets/rhymes.png')} style={styles.image} />
                <Image source={require('../assets/learning.png')} style={styles.image} />
                <Image source={require('../assets/rhymes.png')} style={styles.image} />
                <Image source={require('../assets/games.png')} style={styles.image} />
                <Image source={require('../assets/learning.png')} style={styles.image} />
                <Image source={require('../assets/rhymes.png')} style={styles.image} />


            </ScrollView>

        </View>



    );
}

const styles = StyleSheet.create({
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
