import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TouchableWithoutFeedback, Image } from 'react-native';

const ImageAnimated = () => {

    const imageUrl = "https://i.pinimg.com/originals/20/16/45/201645bdb77d9440ebf7f4387b4ef0c0.gif";

    const [animacion] = useState(new Animated.Value(0));

    const presionaBoton = () => {
        Animated.spring(animacion, {
            toValue: 360,
            useNativeDriver: true
        }).start();
    };

    const soltarBoton = () => {
        Animated.spring(animacion, {
            toValue: 0,
            useNativeDriver: true,
        }).start();
    };

    const interpolacion = animacion.interpolate({
        inputRange: [0, 360],
        outputRange: ['0deg', '360deg']
    })

    const estiloAnimacion = {
        transform: [{
            rotate: interpolacion //enlace entre interpolacion y el estilo
        }]
    }

    return (
        <View>
            <TouchableWithoutFeedback
                onPressIn={() => presionaBoton()}
                onPressOut={() => soltarBoton()}
            >
                <Animated.View style={[estiloAnimacion]}>
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.imagen}
                    >
                    </Image>
                </Animated.View>
            </TouchableWithoutFeedback>
        </View>
    )
}

const styles = StyleSheet.create({
    imagen: {
        width: 200,
        height: 200,
    }
})

export default ImageAnimated