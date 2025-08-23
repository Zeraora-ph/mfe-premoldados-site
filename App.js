import './global-card-hover.css';
import './global.css';
import '@fontsource/sora/300.css';
import '@fontsource/sora/400.css';
import '@fontsource/sora/700.css';
import React, { useState } from 'react';
import { View, Text, Platform } from 'react-native';

// ...existing code...

// Import screens
import HomeScreen from './screens/HomeScreen';
import SobreScreen from './screens/SobreScreen';
import CatalogoScreen from './screens/CatalogoScreen';
import ContatoScreen from './screens/ContatoScreen';
import Header from './components/Header';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen navigation={{ navigate: setCurrentScreen }} />;
      case 'Sobre':
        return <SobreScreen navigation={{ navigate: setCurrentScreen }} />;
      case 'Catalogo':
        return <CatalogoScreen navigation={{ navigate: setCurrentScreen }} />;
      case 'Contato':
        return <ContatoScreen navigation={{ navigate: setCurrentScreen }} />;
      default:
        return <HomeScreen navigation={{ navigate: setCurrentScreen }} />;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <Header navigation={{ navigate: setCurrentScreen }} currentScreen={currentScreen} />
      {renderScreen()}
    </View>
  );
}