import { View, Text, Animated, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TouchableWithoutFeedback, FlatList } from 'react-native';

const FlatListAnimated = () => {


    const datosLista = [
        {
            id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
            title: 'First Item',
        },
        {
            id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
            title: 'Second Item',
        },
        {
            id: '58694a0f-3da1-471f-bd96-145571e29d72',
            title: 'Third Item',
        },
    ];

    const [animaciones] = useState({
        'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba': new Animated.Value(1),
        '3ac68afc-c605-48d3-a4f8-fbd91aa97f63': new Animated.Value(1),
        '58694a0f-3da1-471f-bd96-145571e29d72': new Animated.Value(1),
    });

    const presionaBoton = (id) => {
        Animated.spring(animaciones[id], {
            toValue: 0.8,
            useNativeDriver: true
        }).start();
    };

    const soltarBoton = (id) => {
        Animated.spring(animaciones[id], {
            toValue: 1,
            useNativeDriver: true,
            friction: 4,
            tension: 10
        }).start();
    };

    return (
        <View>
            <FlatList
                style={styles.lista}
                data={datosLista}
                renderItem={({ item }) => (
                    <TouchableWithoutFeedback
                        onPressIn={() => presionaBoton(item.id)}
                        onPressOut={() => soltarBoton(item.id)}
                    >
                        <Animated.Text style={[
                            styles.texto,
                            { transform: [{ scale: animaciones[item.id] }] }
                        ]}>
                            {item.title}
                        </Animated.Text>
                    </TouchableWithoutFeedback>
                )}
            >
            </FlatList>
        </View>
    )
}

const styles = StyleSheet.create({
    lista: {
        backgroundColor: 'yellow',
        marginVertical: 4,
        marginHorizontal: 16,
        flex: 1,
        width: 350,
        height: 200
    },
    texto: {
        fontSize: 30,
        textAlign: 'center',
        color: 'red'
    }
})

export default FlatListAnimated