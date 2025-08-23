import React, { useState } from 'react';
import { View, Text, Platform } from 'react-native';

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