import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';

// Logo do Footer
const FooterLogo = () => (
  <View style={{
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 6
  }}>
    <img
      src={require('../assets/images/logo/Logo 2.png')}
      alt="Logo MFE"
      style={{ width: 56, height: 56, objectFit: 'contain', borderRadius: 10 }}
    />
  </View>
);

// Seção de links
const LinkSection = ({ title, links, navigation }) => {
  return (
    <View style={{ marginBottom: 24 }}>
      <Text style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: 'var(--color-primary)',
        marginBottom: 12,
        fontFamily: 'Sora',
        letterSpacing: 0.2
      }}>{title}</Text>
      {links.map((link, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => {
            if (link.external) {
              Linking.openURL(link.url);
            } else {
              navigation.navigate(link.screen);
            }
          }}
          style={{
            marginBottom: 8,
            borderRadius: 6,
            paddingVertical: 4,
            paddingHorizontal: 2,
            transitionProperty: 'background',
            transitionDuration: '0.18s',
          }}
          activeOpacity={0.8}
        >
          <Text style={{
            color: 'var(--color-secondary)',
            fontFamily: 'Sora',
            fontSize: 16,
            letterSpacing: 0.1,
            transitionProperty: 'color',
            transitionDuration: '0.18s',
          }}>
            {link.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function Footer({ navigation }) {
  const navegacaoLinks = [
    { name: 'Início', screen: 'Início' },
    { name: 'Sobre', screen: 'Sobre' },
    { name: 'Catálogo', screen: 'Catalogo' },
    { name: 'Contato', screen: 'Contato' }
  ];

  const contatoLinks = [
    { name: '(21) 98414-8121', url: 'tel:21984148121', external: true },
    { name: 'mfelajes@gmail.com', url: 'mailto:mfelajes@gmail.com', external: true },
    { name: '@mfe_premoldados', url: 'https://instagram.com/mfe_premoldados', external: true }
  ];

  const produtoLinks = [
    { name: 'Blocos', screen: 'Catalogo' },
    { name: 'Lajes', screen: 'Catalogo' },
    { name: 'Pisos', screen: 'Catalogo' },
    { name: 'Decorativos', screen: 'Catalogo' }
  ];


  // Responsividade real: hook para detectar largura da tela
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth <= 700;
    }
    return false;
  });

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 700);
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <View style={{
      backgroundColor: 'var(--color-gray-100)',
      paddingTop: isMobile ? 32 : 48,
      paddingBottom: isMobile ? 16 : 24,
      paddingHorizontal: isMobile ? 8 : 24,
      width: '100%',
      animationName: 'fadeIn',
      animationDuration: '0.7s',
      animationTimingFunction: 'cubic-bezier(.4,0,.2,1)'
    }}>
      <View style={{
        maxWidth: 1200,
        alignSelf: 'center',
        width: '100%'
      }}>
        {/* Conteúdo principal do footer - responsivo */}
        <View style={{
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'center' : 'flex-start',
          justifyContent: isMobile ? 'center' : 'space-between',
          marginBottom: isMobile ? 16 : 32,
          gap: isMobile ? 24 : 64,
          flexWrap: 'wrap',
          textAlign: isMobile ? 'center' : 'left',
          width: '100%'
        }}>
          {/* Logo e descrição */}
          <View style={{ minWidth: isMobile ? 0 : 220, maxWidth: 400, flex: 1, alignItems: isMobile ? 'center' : 'flex-start', marginBottom: isMobile ? 20 : 0, width: isMobile ? '100%' : undefined }}>
            <FooterLogo />
            <Text style={{
              color: 'var(--color-secondary)',
              fontFamily: 'Sora',
              lineHeight: 24,
              fontSize: 15,
              marginBottom: 0,
              textAlign: isMobile ? 'center' : 'left'
            }}>
              Solidez, eficiência e confiabilidade na construção civil.{"\n"}
              Especializada em concreto pré-moldado.
            </Text>
          </View>

          {/* Colunas de links */}
          <View style={{
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? 8 : 80,
            flex: 2,
            justifyContent: isMobile ? 'center' : 'flex-end',
            alignItems: isMobile ? 'center' : 'flex-start',
            flexWrap: 'wrap',
            minWidth: isMobile ? 0 : 220,
            marginTop: isMobile ? 12 : 0,
            width: isMobile ? '100%' : undefined
          }}>
            <LinkSection title="Navegação" links={navegacaoLinks} navigation={navigation} />
            <LinkSection title="Produtos" links={produtoLinks} navigation={navigation} />
            <LinkSection title="Contato" links={contatoLinks} navigation={navigation} />
          </View>
        </View>

        {/* Linha divisória */}
        <View style={{
          borderTopWidth: 1,
          borderTopColor: 'var(--color-muro)',
          paddingTop: 24
        }}>
          <View style={{
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            {/* Copyright */}
            <Text style={{
              color: 'var(--color-secondary)',
              fontFamily: 'Sora',
              textAlign: 'center',
              marginBottom: 16,
              fontSize: 14
            }}>
              © 2025 MFE Pré Moldados. Todos os direitos reservados.
            </Text>

            {/* Links adicionais */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 24
            }}>
              <TouchableOpacity 
                onPress={() => Linking.openURL('tel:21984148121')}
                style={{
                  marginRight: 0,
                  borderRadius: 8,
                  backgroundColor: 'var(--color-primary)',
                  paddingVertical: 7,
                  paddingHorizontal: 18,
                  marginHorizontal: 4,
                  transitionProperty: 'background',
                  transitionDuration: '0.18s',
                }}
                activeOpacity={0.85}
              >
                <Text style={{
                  color: 'var(--color-neutral)',
                  fontFamily: 'Sora',
                  fontWeight: '600',
                  fontSize: 15
                }}>Orçamento</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={() => Linking.openURL('https://instagram.com/mfe_premoldados')}
                style={{
                  borderRadius: 8,
                  backgroundColor: 'var(--color-primary)',
                  paddingVertical: 7,
                  paddingHorizontal: 18,
                  marginHorizontal: 4,
                  transitionProperty: 'background',
                  transitionDuration: '0.18s',
                }}
                activeOpacity={0.85}
              >
                <Text style={{
                  color: 'var(--color-neutral)',
                  fontFamily: 'Sora',
                  fontWeight: '600',
                  fontSize: 15
                }}>Instagram</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}