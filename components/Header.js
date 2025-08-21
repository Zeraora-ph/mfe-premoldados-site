import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { motion, AnimatePresence } from 'framer-motion';

const MotionView = motion(View);
const MotionText = motion(Text);
const MotionTouchableOpacity = motion(TouchableOpacity);

// Skip link para acessibilidade
const SkipLink = () => (
  <TouchableOpacity 
    className="skip-link"
    onPress={() => {/* scroll to main content */}}
    accessibilityLabel="Pular para conteúdo principal"
  >
    <Text className="text-neutral font-sora">Pular para conteúdo</Text>
  </TouchableOpacity>
);

// Logo Component - Cubo geométrico
const Logo = () => (
  <MotionView 
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ duration: 0.5, type: "spring" }}
    className="flex-row items-center"
  >
    <View className="w-10 h-10 mr-3 relative">
      {/* Cubo geométrico */}
      <View className="absolute inset-0 bg-primary rounded-md transform rotate-12" />
      <View className="absolute inset-1 bg-neutral rounded-sm" />
      <View className="absolute inset-2 bg-primary rounded-sm" />
    </View>
    <Text className="text-2xl font-bold text-primary font-sora">MFE</Text>
  </MotionView>
);

// Menu Items
const menuItems = [
  { name: 'Home', screen: 'Home' },
  { name: 'Sobre', screen: 'Sobre' },
  { name: 'Catálogo', screen: 'Catalogo' },
  { name: 'Contato', screen: 'Contato' },
];

export default function Header() {
  const navigation = useNavigation();
  const route = useRoute();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (screen) => route.name === screen;

  // Desktop Menu
  const DesktopMenu = () => (
    <MotionView 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="hidden md:flex flex-row space-x-8"
    >
      {menuItems.map((item) => (
        <MotionTouchableOpacity
          key={item.screen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onPress={() => navigation.navigate(item.screen)}
          className={`px-4 py-2 rounded-lg transition-all duration-200 focus-visible ${
            isActive(item.screen) ? 'bg-primary' : 'hover:bg-gray-100'
          }`}
          accessibilityRole="button"
          accessibilityLabel={`Navegar para ${item.name}`}
          accessibilityState={{ selected: isActive(item.screen) }}
        >
          <Text 
            className={`font-sora font-medium ${
              isActive(item.screen) ? 'text-neutral' : 'text-secondary hover:text-primary'
            }`}
          >
            {item.name}
          </Text>
        </MotionTouchableOpacity>
      ))}
    </MotionView>
  );

  // Mobile Hamburger
  const HamburgerButton = () => (
    <MotionTouchableOpacity
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onPress={() => setIsMenuOpen(!isMenuOpen)}
      className="md:hidden p-2 focus-visible"
      accessibilityRole="button"
      accessibilityLabel={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
      accessibilityState={{ expanded: isMenuOpen }}
    >
      <View className="space-y-1">
        <View className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
        <View className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
        <View className={`w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
      </View>
    </MotionTouchableOpacity>
  );

  // Mobile Menu
  const MobileMenu = () => (
    <AnimatePresence>
      {isMenuOpen && (
        <MotionView
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden absolute top-full left-0 right-0 bg-neutral shadow-lg border-t border-gray-200"
        >
          {menuItems.map((item, index) => (
            <MotionView
              key={item.screen}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <MotionTouchableOpacity
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onPress={() => {
                  navigation.navigate(item.screen);
                  setIsMenuOpen(false);
                }}
                className={`px-6 py-4 border-b border-gray-100 focus-visible ${
                  isActive(item.screen) ? 'bg-blue-50' : ''
                }`}
                accessibilityRole="button"
                accessibilityLabel={`Navegar para ${item.name}`}
              >
                <Text 
                  className={`font-sora font-medium ${
                    isActive(item.screen) ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {item.name}
                </Text>
              </MotionTouchableOpacity>
            </MotionView>
          ))}
        </MotionView>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {Platform.OS === 'web' && <SkipLink />}
      <MotionView
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`bg-neutral shadow-md relative ${Platform.OS === 'web' ? 'sticky top-0' : ''} z-50`}
        role="banner"
      >
      <View className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <View className="flex-row justify-between items-center h-16">
          <Logo />
          <DesktopMenu />
          <HamburgerButton />
        </View>
      </View>
      <MobileMenu />
    </MotionView>
    </>
  );
}