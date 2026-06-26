import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

const Animacion1 = () => {

    const [animacion] = useState(new Animated.Value(0));
    /*useEffect(()=> { //se ejecuta al momento de que el componente se renderiza, solo espera un array vacio para que se efectue
        
    }, []);*/

    useEffect(() => {
        Animated.timing(animacion, {
            toValue: 1, //valor al que va a llegar
            duration: 500, //en ms
        }).start();
    }, []);

    return (
        <Animated.View style={{ opacity: animacion }}>
            <Text style={styles.texto}>Animacion 1</Text>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    texto: {
        fontSize: 20,
        textAlign: 'center'
    }
})

export default Animacion1

//<></> fragments