import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#FFFFFF',
    position: Platform.OS === 'web' ? 'sticky' : 'relative',
    top: 0,
    zIndex: 50,
  },
  container: {
    maxWidth: 1280,
    marginHorizontal: 'auto',
    paddingHorizontal: 16,
    width: '100%',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 72,
    paddingVertical: 8,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    userSelect: 'none',
    marginRight: 12,
  },
  logoIcon: {
    width: 44,
    height: 44,
    marginRight: 12,
    position: 'relative',
  },
  logoShape1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0587F0',
    borderRadius: 8,
    opacity: 0.85,
    transform: [{ rotate: '12deg' }],
    // boxShadow removido
  },
  logoShape2: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: 6,
    bottom: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    opacity: 0.95,
  },
  logoShape3: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: '#0587F0',
    borderRadius: 2,
    opacity: 0.7,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0587F0',
    fontFamily: 'Sora',
    letterSpacing: 1.2,
    // textShadow removido
  },
  desktopMenu: {
    flexDirection: 'row',
    gap: 4,
    // Esconde no mobile via media query
  },
  mobileMenuWrapper: {
    display: 'none',
  },
  menuItem: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    marginHorizontal: 2,
    backgroundColor: 'transparent',
    // transition removido
    // outline removido
  },
  menuItemActive: {
    backgroundColor: '#0587F0',
    // boxShadow removido
  },
  menuItemText: {
    fontFamily: 'Sora',
    fontWeight: '500',
    color: '#96A0AA',
    fontSize: 17,
    letterSpacing: 0.2,
    // transition removido
  },
  menuItemTextActive: {
    color: '#FFFFFF',
  },
  hamburger: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#E5F1FB',
    marginLeft: 12,
    display: 'none',
  },
  hamburgerLine: {
    width: 28,
    height: 3,
    backgroundColor: '#0587F0',
    marginVertical: 3,
    borderRadius: 2,
  },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    zIndex: 100,
    display: 'none',
  },
  mobileMenuItem: {
    paddingHorizontal: 28,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    backgroundColor: 'transparent',
    // transition removido
  },
  mobileMenuItemActive: {
    backgroundColor: '#E5F1FB',
  },
  mobileMenuItemText: {
    fontFamily: 'Sora',
    fontWeight: '500',
    color: '#96A0AA',
    fontSize: 18,
    letterSpacing: 0.2,
  },
  mobileMenuItemTextActive: {
    color: '#0587F0',
    fontWeight: '700',
  },
});

// Menu Items
const menuItems = [
  { name: 'Home', screen: 'Home' },
  { name: 'Sobre', screen: 'Sobre' },
  { name: 'Catálogo', screen: 'Catalogo' },
  { name: 'Contato', screen: 'Contato' },
];

export default function Header({ navigation, currentScreen }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (screen) => currentScreen === screen;

  // Logo Component
  const Logo = () => (
    <View style={styles.logo} tabIndex={0} aria-label="MFE Pré Moldados" role="img">
      <img
        src={require('../assets/images/logo/Logo 2.png')}
        alt="Logo MFE"
        style={{ width: 72, height: 72, objectFit: 'contain', borderRadius: 12, marginRight: 16 }}
      />
    </View>
  );

  // Desktop Menu
  const DesktopMenu = () => (
    <View style={styles.desktopMenu}>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.screen}
          onPress={() => navigation.navigate(item.screen)}
          style={[
            styles.menuItem,
            isActive(item.screen) && styles.menuItemActive
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Navegar para ${item.name}`}
          accessibilityState={{ selected: isActive(item.screen) }}
          activeOpacity={0.85}
        >
          <Text 
            style={[
              styles.menuItemText,
              isActive(item.screen) && styles.menuItemTextActive
            ]}
          >
            {item.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  // Mobile Hamburger
  const HamburgerButton = () => (
    <TouchableOpacity
      onPress={() => setIsMenuOpen(!isMenuOpen)}
      style={styles.hamburger}
      accessibilityRole="button"
      accessibilityLabel={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
      accessibilityState={{ expanded: isMenuOpen }}
      activeOpacity={0.8}
    >
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
    </TouchableOpacity>
  );

  // Mobile Menu
  const MobileMenu = () => (
    isMenuOpen && (
      <View style={styles.mobileMenu}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.screen}
            onPress={() => {
              navigation.navigate(item.screen);
              setIsMenuOpen(false);
            }}
            style={[
              styles.mobileMenuItem,
              isActive(item.screen) && styles.mobileMenuItemActive
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Navegar para ${item.name}`}
            activeOpacity={0.85}
          >
            <Text 
              style={[
                styles.mobileMenuItemText,
                isActive(item.screen) && styles.mobileMenuItemTextActive
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    )
  );

  // Responsividade real via CSS media queries
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const style = document.createElement('style');
      style.innerHTML = `
        @media (max-width: 900px) {
          .desktop-menu { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .mobile-menu-wrapper { display: block !important; position: relative; }
          .mobile-menu { display: block !important; }
        }
      `;
      document.head.appendChild(style);
      return () => { document.head.removeChild(style); };
    }
  }, []);

  return (
    <View style={styles.header} role="banner">
      <View style={styles.container}>
        <View style={styles.headerContent}>
          <Logo />
          <View className="desktop-menu"><DesktopMenu /></View>
          <TouchableOpacity className="hamburger-btn" onPress={() => setIsMenuOpen(!isMenuOpen)} style={styles.hamburger} accessibilityRole="button" accessibilityLabel={isMenuOpen ? 'Fechar menu' : 'Abrir menu'} accessibilityState={{ expanded: isMenuOpen }} activeOpacity={0.8}>
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
          </TouchableOpacity>
        </View>
      </View>
      <View className="mobile-menu-wrapper" style={styles.mobileMenuWrapper}>
        {isMenuOpen && <View className="mobile-menu" style={styles.mobileMenu}><MobileMenu /></View>}
      </View>
    </View>
  );
}