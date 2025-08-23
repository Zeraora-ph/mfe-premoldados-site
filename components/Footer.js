import React from 'react';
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
    { name: 'Home', screen: 'Home' },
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

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const style = document.createElement('style');
      style.innerHTML = `
        @media (max-width: 700px) {
          .footer-main-row { flex-direction: column !important; align-items: center !important; text-align: center !important; gap: 32px !important; }
          .footer-links-row { flex-direction: column !important; align-items: center !important; gap: 12px !important; margin-top: 16px !important; }
          .footer-logo-desc { align-items: center !important; margin-bottom: 24px !important; }
        }
      `;
      document.head.appendChild(style);
      return () => { document.head.removeChild(style); };
    }
  }, []);

  return (
    <View style={{
      backgroundColor: 'var(--color-gray-100)',
      paddingTop: 48,
      paddingBottom: 24,
      paddingHorizontal: 24,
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
        {/* Conteúdo principal do footer - responsivo real */}
        <View className="footer-main-row" style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          marginBottom: 32,
          gap: 64,
          flexWrap: 'wrap',
          textAlign: 'left'
        }}>
          {/* Logo e descrição */}
          <View className="footer-logo-desc" style={{ minWidth: 220, maxWidth: 400, flex: 1, alignItems: 'flex-start', marginBottom: 0 }}>
            <FooterLogo />
            <Text style={{
              color: 'var(--color-secondary)',
              fontFamily: 'Sora',
              lineHeight: 24,
              fontSize: 15,
              marginBottom: 0,
              textAlign: 'left'
            }}>
              Solidez, eficiência e confiabilidade na construção civil.{"\n"}
              Especializada em concreto pré-moldado.
            </Text>
          </View>

          {/* Colunas de links */}
          <View className="footer-links-row" style={{
            flexDirection: 'row',
            gap: 80,
            flex: 2,
            justifyContent: 'flex-end',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            minWidth: 220,
            marginTop: 0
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