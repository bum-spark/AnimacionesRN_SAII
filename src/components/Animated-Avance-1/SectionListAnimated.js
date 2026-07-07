import { View, Text, Animated, StyleSheet, SafeAreaView, StatusBar, SectionList } from 'react-native'
import React, { useEffect, useState } from 'react'

const SectionListAnimated = () => {

    const DATA = [
        {
            title: 'Main dishes',
            data: ['Pizza', 'Burger', 'Risotto'],
        },
        {
            title: 'Sides',
            data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
        },
        {
            title: 'Drinks',
            data: ['Water', 'Coke', 'Beer'],
        },
        {
            title: 'Desserts',
            data: ['Cheese Cake', 'Ice Cream'],
        },
    ];

    const [animacion] = useState(new Animated.Value(0));

    useEffect(() => {
        Animated.spring(animacion, {
            toValue: 1,
            friction: 4,
            tension: 20,
            useNativeDriver: true
        }).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <SectionList
                sections={DATA}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.title}>{item}</Text>
                    </View>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <Animated.Text style={[
                        styles.header,
                        {
                            opacity: animacion,
                            transform: [{ scale: animacion }]
                        }
                    ]}>
                        {title}
                    </Animated.Text>
                )}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: StatusBar.currentHeight || 20,
        marginHorizontal: 16,
    },
    item: {
        backgroundColor: '#f9c2ff',
        padding: 20,
        marginVertical: 8,
    },
    header: {
        fontSize: 32,
        backgroundColor: '#fff',
        fontWeight: 'bold',
        paddingVertical: 5,
    },
    title: {
        fontSize: 24,
    },
});

export default SectionListAnimated