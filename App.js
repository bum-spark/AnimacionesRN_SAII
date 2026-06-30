import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Animacion1 from './components/Animacion1';
import Animacion2 from './components/Animacion2';
import Animacion3 from './components/Animacion3';
import Animacion4 from './components/Animacion4';
import Animacion5 from './components/Animacion5';
import FlatListAnimated from './components/Animated-Avance-1/FlatListAnimated';
import ImageAnimated from './components/Animated-Avance-1/ImageAnimated';
import ScrollViewAnimated from './components/Animated-Avance-1/ScrollViewAnimated';
import SectionListAnimated from './components/Animated-Avance-1/SectionListAnimated';
import Animacion6 from './components/Animacion6';
import AnimatedEjercicio from './components/AnimatedEjercicio';

export default function App() {
  return (
    <View style={styles.container}>
      {/* <Animacion1 /> */}
      {/* <Animacion2 /> */}
      {/* <Animacion3 /> */}
      {/* <Animacion4 /> */}
      {/* <Animacion5></Animacion5> */}

      {/* Animaciones Avance 1 */}
      {/* <FlatListAnimated></FlatListAnimated> */}
      {/* <ImageAnimated></ImageAnimated> */}
      {/* <ScrollViewAnimated></ScrollViewAnimated> */}
      {/* <SectionListAnimated></SectionListAnimated> */}

      {/* <Animacion6 /> */}
      <AnimatedEjercicio />


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
