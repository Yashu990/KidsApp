import React from 'react';
import {
    View,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ImageBackground,
    ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HeroBanner from './HeroBanner';
import Content from './Content';
import TopProduct from './TopProduct';
import Footer from './Footer';

export default function HomePage() {
    return (
        <ImageBackground
            source={require('../assets/Backgroundimage.png')}
            style={styles.background}
            imageStyle={{ opacity: 0.5 }}
        >
            <ScrollView contentContainerStyle={styles.container}>

                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color="white" />
                        <TextInput
                            placeholder="Search"
                            placeholderTextColor="white"
                            style={styles.searchInput}
                        />
                    </View>

                    <TouchableOpacity>
                        <Ionicons name="person-circle" size={32} color="black" />
                    </TouchableOpacity>
                </View>
                
                <HeroBanner/>
                <Content/>
                <TopProduct/>
                <Footer/>

            </ScrollView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
    },
    container: {
        paddingTop: 52,
        paddingBottom: 20, // so last item isn't cut off
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingBottom: 10,
        backgroundColor: 'rgba(169, 29, 29, 0.5)',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#444',
        borderRadius: 25,
        paddingHorizontal: 12,
        flex: 1,
        marginRight: 15,
        height: 40,
        marginTop:10,
    },
    searchInput: {
        flex: 1,
        color: 'white',
        marginLeft: 8,
        fontSize: 16,
    },
});
