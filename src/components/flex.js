import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
    return (
        <View style={styles.container}>
            <View style={styles.caja1}></View>
            <View style={styles.caja2}></View>
            <View style={styles.caja3}></View>
            <View style={styles.caja4}></View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,//-> si lo quitamos ni abarca toda la pantalla
        backgroundColor: 'blue',
        flexDirection: 'row', //-> cambia la direccion del flex
        justifyContent: 'center' //-> distribuye el espacio entre los elementos
    },
    caja1: {
        //flex: 2, //Este abarca lo de dos
        padding: 20,
        backgroundColor: 'red'
    },
    caja2: {
        //flex: 1, //Este lo de uno
        padding: 20,
        backgroundColor: 'yellow'
    },
    caja3: {
        padding: 20,
        backgroundColor: 'teal'
    },
    caja4: {
        padding: 20,
        backgroundColor: 'green'
    }
});
