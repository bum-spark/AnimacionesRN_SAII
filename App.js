import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Animacion1 from './src/components/Animacion1';
import Animacion2 from './src/components/Animacion2';
import Animacion3 from './src/components/Animacion3';
import Animacion4 from './src/components/Animacion4';
import Animacion5 from './src/components/Animacion5';
import FlatListAnimated from './src/components/Animated-Avance-1/FlatListAnimated';
import ImageAnimated from './src/components/Animated-Avance-1/ImageAnimated';
import ScrollViewAnimated from './src/components/Animated-Avance-1/ScrollViewAnimated';
import SectionListAnimated from './src/components/Animated-Avance-1/SectionListAnimated';
import Animacion6 from './src/components/Animacion6';
import AnimatedEjercicio from './src/components/AnimatedEjercicio';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import PerfilScreens from './src/screens/PerfilScreens';
import ConfigScreen from './src/screens/ConfigScreen';

export default function App() {

  const Stack = createNativeStackNavigator();

  return (
    // <View style={styles.container}>
    //   {/* <Animacion1 /> */}
    //   {/* <Animacion2 /> */}
    //   {/* <Animacion3 /> */}
    //   {/* <Animacion4 /> */}
    //   {/* <Animacion5></Animacion5> */}

    //   {/* Animaciones Avance 1 */}
    //   {/* <FlatListAnimated></FlatListAnimated> */}
    //   {/* <ImageAnimated></ImageAnimated> */}
    //   {/* <ScrollViewAnimated></ScrollViewAnimated> */}
    //   {/* <SectionListAnimated></SectionListAnimated> */}

    //   {/* <Animacion6 /> */}
    //   <AnimatedEjercicio />


    // </View>

    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialEouteName="Inicio"
          screenOptions={
            {
              headerTitleAlign: 'right',
              headerStyle: {
                backgroundColor: '#F4511E'
              },
              headerTintColor: '#fff'
            }
          }
        >
          <Stack.Screen name='Inicio' component={HomeScreen}
            options={{
              title: 'Menu principal',
              headerStyle: { backgroundColor: '#10B981' },
              headerTintColor: '#fff'
            }} />

          <Stack.Screen name='Mi Perfil' component={PerfilScreens}
            options={{
              title: 'Mi Perfil',
              headerStyle: { backgroundColor: '#3B82f6' },
              headerTintColor: '#fff'
            }} />

          <Stack.Screen name='Config' component={ConfigScreen}
            options={{
              title: 'Configuracion',
              headerStyle: { backgroundColor: '#64748B' },
              headerTintColor: '#fff'
            }} />

        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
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
