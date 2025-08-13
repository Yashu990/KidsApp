import { View, Text, Image } from 'react-native';


export default function HeroBanner() {
    return (
        <View style={{ alignItems: 'center', marginVertical: 20 }}>
            <Image
                source={require('../assets/hero-banner.png')}
                style={{ width: '100%', height: 520, resizeMode: 'cover',  }}
            />
            
        </View>
    );
}