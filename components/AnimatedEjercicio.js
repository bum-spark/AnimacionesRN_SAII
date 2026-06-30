import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useState, useEffect } from 'react'

const AnimatedEjercicio = () => {

    const [posicionY] = useState(new Animated.Value(0));
    const [escala] = useState(new Animated.Value(1));

    useEffect(() => {
        Animated.sequence([

            Animated.timing(posicionY, {
                toValue: 250,
                duration: 1000
            }),

            Animated.spring(escala, {
                toValue: 10,
                friction: 2,
                tension: 40
            }),

            Animated.spring(escala, {
                toValue: 1,
                friction: 5,
                tension: 40
            }),

            Animated.timing(posicionY, {
                toValue: 600,
                duration: 1000
            }),

        ]).start();
    }, []);

    const estiloAnimacion = {
        transform: [
            { translateY: posicionY },
            { scale: escala },
        ]
    }

    return (
        <View style={{ flex: 1, alignItems: 'center' }}>
            <Animated.View style={[styles.contenedor, estiloAnimacion]}>
            </Animated.View>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        width: 10,
        height: 10,
        backgroundColor: 'cornflowerblue',
        marginTop: 50
    }
})

export default AnimatedEjercicio