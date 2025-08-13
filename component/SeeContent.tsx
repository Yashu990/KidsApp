import { ScrollView, Image, StyleSheet, TouchableOpacity, View  } from 'react-native';
import {useNavigation} from '@react-navigation/native';
import TopProduct from './TopProduct';
import Rhymes from './Rhymes';
import Footer from './Footer';
import HeroBanner from './HeroBanner';
export default function SeeContent() {
     
    return (
        <View style={{ backgroundColor: 'lightblue' }}>
        <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.main}
        >
            <Image source={require('../assets/games.png')} style={styles.image} /> 
            <Image source={require('../assets/learning.png')} style={styles.image} />
            <Image source={require('../assets/rhymes.png')} style={styles.image} />
            <Image source={require('../assets/games.png')} style={styles.image} />
            <Image source={require('../assets/learning.png')} style={styles.image} />
            <Image source={require('../assets/rhymes.png')} style={styles.image} />
        </ScrollView>
        <TopProduct/>
        <Rhymes/>
        
        <HeroBanner/>
        <Footer/>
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
