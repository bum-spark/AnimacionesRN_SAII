import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion2 = () => {

    const [animacion] = useState(new Animated.Value(0));
    /*useEffect(()=> { //se ejecuta al momento de que el componente se renderiza, solo espera un array vacio para que se efectue
        
    }, []);*/

    useEffect(() => {
        Animated.timing(animacion, {
            toValue: 450, //valor al que va a llegar
            duration: 10000, //en ms
        }).start();
    }, []);

    return (
        <Animated.View style={[styles.caja, { width: animacion, height: animacion }]}>

        </Animated.View>
    )
}

const styles = StyleSheet.create({
    caja: {
        width: 100,
        height: 100,
        backgroundColor: 'cornflowerblue'
    }
})

export default Animacion2