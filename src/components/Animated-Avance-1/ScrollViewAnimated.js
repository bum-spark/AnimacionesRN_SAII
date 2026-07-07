import { View, Text, Animated, StyleSheet, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'

const ScrollViewAnimated = () => {

    const [animacion1] = useState(new Animated.Value(0));
    const [animacion2] = useState(new Animated.Value(0));
    const [animacion3] = useState(new Animated.Value(0));
    const [animacion4] = useState(new Animated.Value(0));
    const [animacion5] = useState(new Animated.Value(0));
    const [animacion6] = useState(new Animated.Value(0));

    useEffect(() => {
        Animated.spring(animacion1, { toValue: 1, friction: 5 }).start();
        Animated.spring(animacion2, { toValue: 1, delay: 200, friction: 5 }).start();
        Animated.spring(animacion3, { toValue: 1, delay: 400, friction: 5 }).start();
        Animated.spring(animacion4, { toValue: 1, delay: 600, friction: 5 }).start();
        Animated.spring(animacion5, { toValue: 1, delay: 800, friction: 5 }).start();
        Animated.spring(animacion6, { toValue: 1, delay: 1000, friction: 5 }).start();
    }, []);

    return (
        <ScrollView>
            <Animated.View style={[styles.tarjeta, {
                opacity: animacion1,
                transform: [{ translateX: animacion1.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 1</Text>
            </Animated.View>

            <Animated.View style={[styles.tarjeta, {
                opacity: animacion2,
                transform: [{ translateX: animacion2.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 2</Text>
            </Animated.View>

            <Animated.View style={[styles.tarjeta, {
                opacity: animacion3,
                transform: [{ translateX: animacion3.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 3</Text>
            </Animated.View>

            <Animated.View style={[styles.tarjeta, {
                opacity: animacion4,
                transform: [{ translateX: animacion4.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 4</Text>
            </Animated.View>

            <Animated.View style={[styles.tarjeta, {
                opacity: animacion5,
                transform: [{ translateX: animacion5.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 5</Text>
            </Animated.View>

            <Animated.View style={[styles.tarjeta, {
                opacity: animacion6,
                transform: [{ translateX: animacion6.interpolate({ inputRange: [0, 1], outputRange: [400, 0] }) }]
            }]}>
                <Text style={styles.texto}>Tarjeta 6</Text>
            </Animated.View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    tarjeta: {
        backgroundColor: '#2c3e50',
        marginVertical: 8,
        marginHorizontal: 16,
        padding: 50,
        borderRadius: 15,
        alignItems: 'center',
        height: 200,
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 3,
    },
    texto: {
        fontSize: 28,
        fontWeight: '700',
        color: '#ffffff'
    }
})

export default ScrollViewAnimated