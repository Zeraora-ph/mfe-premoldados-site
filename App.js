import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Platform } from 'react-native';
import { motion, AnimatePresence } from 'framer-motion';

// Import CSS for web
if (Platform.OS === 'web') {
  require('./global.css');
  
  // SEO Meta tags
  document.title = 'MFE Pré Moldados - Solidez e Inovação em Concreto';
  
  const metaTags = [
    { name: 'description', content: 'MFE Pré Moldados - Especializada em concreto pré-moldado, oferecendo soluções de qualidade para construção civil em Xerém/RJ.' },
    { name: 'keywords', content: 'pré-moldados, concreto, lajes, blocos, construção civil, Xerém, Rio de Janeiro' },
    { name: 'author', content: 'MFE Pré Moldados' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { property: 'og:title', content: 'MFE Pré Moldados - Solidez e Inovação' },
    { property: 'og:description', content: 'Soluções em concreto pré-moldado com qualidade e inovação' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' }
  ];
  
  metaTags.forEach(tag => {
    const meta = document.createElement('meta');
    Object.keys(tag).forEach(key => {
      meta.setAttribute(key, tag[key]);
    });
    document.head.appendChild(meta);
  });
}

// Import screens
import HomeScreen from './screens/HomeScreen';
import SobreScreen from './screens/SobreScreen';
import CatalogoScreen from './screens/CatalogoScreen';
import ContatoScreen from './screens/ContatoScreen';
import Header from './components/Header';

const Stack = createNativeStackNavigator();
const MotionView = motion.View;

// Componente wrapper para transições de página
const PageTransition = ({ children }) => (
  <MotionView
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
    style={{ flex: 1 }}
  >
    {children}
  </MotionView>
);

// Screens com transições
const AnimatedHomeScreen = () => (
  <PageTransition>
    <HomeScreen />
  </PageTransition>
);

const AnimatedSobreScreen = () => (
  <PageTransition>
    <SobreScreen />
  </PageTransition>
);

const AnimatedCatalogoScreen = () => (
  <PageTransition>
    <CatalogoScreen />
  </PageTransition>
);

const AnimatedContatoScreen = () => (
  <PageTransition>
    <ContatoScreen />
  </PageTransition>
);

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AnimatePresence mode="wait">
          <Stack.Navigator
            screenOptions={{
              header: () => <Header />,
              contentStyle: { backgroundColor: '#FFFFFF' },
              animation: 'fade',
              animationDuration: 300
            }}
          >
            <Stack.Screen 
              name="Home" 
              component={AnimatedHomeScreen}
              options={{ 
                title: 'Home - MFE Pré Moldados',
                headerTitle: 'Home'
              }}
            />
            <Stack.Screen 
              name="Sobre" 
              component={AnimatedSobreScreen}
              options={{ 
                title: 'Sobre - MFE Pré Moldados',
                headerTitle: 'Sobre'
              }}
            />
            <Stack.Screen 
              name="Catalogo" 
              component={AnimatedCatalogoScreen}
              options={{ 
                title: 'Catálogo - MFE Pré Moldados',
                headerTitle: 'Catálogo'
              }}
            />
            <Stack.Screen 
              name="Contato" 
              component={AnimatedContatoScreen}
              options={{ 
                title: 'Contato - MFE Pré Moldados',
                headerTitle: 'Contato'
              }}
            />
          </Stack.Navigator>
        </AnimatePresence>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}