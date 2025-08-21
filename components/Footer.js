import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { motion } from 'framer-motion';
import { useNavigation } from '@react-navigation/native';

const MotionView = motion(View);
const MotionText = motion(Text);

// Logo do Footer
const FooterLogo = () => (
  <MotionView 
    initial={{ scale: 0 }}
    whileInView={{ scale: 1 }}
    transition={{ duration: 0.5, type: "spring" }}
    className="flex-row items-center mb-4"
  >
    <View className="w-8 h-8 mr-2 relative">
      <View className="absolute inset-0 bg-primary rounded-md transform rotate-12" />
      <View className="absolute inset-1 bg-neutral rounded-sm" />
      <View className="absolute inset-2 bg-primary rounded-sm" />
    </View>
    <Text className="text-xl font-bold text-primary font-sora">MFE Pré Moldados</Text>
  </MotionView>
);

// Seção de links
const LinkSection = ({ title, links }) => {
  const navigation = useNavigation();

  return (
    <MotionView
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6 md:mb-0"
    >
      <Text className="text-lg font-bold text-primary mb-3 font-sora">{title}</Text>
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
          className="mb-2"
        >
          <Text className="text-secondary font-sora hover:text-primary transition-colors">
            {link.name}
          </Text>
        </TouchableOpacity>
      ))}
    </MotionView>
  );
};

export default function Footer() {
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

  return (
    <MotionView
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-100 pt-12 pb-6 px-6"
    >
      <View className="max-w-6xl mx-auto">
        {/* Conteúdo principal do footer */}
        <View className="flex-col md:flex-row md:justify-between mb-8">
          {/* Logo e descrição */}
          <MotionView
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="mb-6 md:mb-0 md:w-1/3"
          >
            <FooterLogo />
            <Text className="text-secondary font-sora leading-relaxed max-w-sm">
              Solidez, eficiência e confiabilidade na construção civil. 
              Especializada em concreto pré-moldado.
            </Text>
          </MotionView>

          {/* Links de navegação */}
          <View className="flex-col md:flex-row md:space-x-12 md:w-2/3">
            <LinkSection title="Navegação" links={navegacaoLinks} />
            <LinkSection title="Produtos" links={produtoLinks} />
            <LinkSection title="Contato" links={contatoLinks} />
          </View>
        </View>

        {/* Linha divisória */}
        <View className="border-t border-gray-300 pt-6">
          <MotionView
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex-col md:flex-row md:justify-between md:items-center"
          >
            {/* Copyright */}
            <Text className="text-secondary font-sora text-center md:text-left mb-4 md:mb-0">
              © 2025 MFE Pré Moldados. Todos os direitos reservados.
            </Text>

            {/* Links adicionais */}
            <View className="flex-row justify-center md:justify-end space-x-6">
              <TouchableOpacity onPress={() => Linking.openURL('tel:21984148121')}>
                <Text className="text-primary font-sora font-medium">Orçamento</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => Linking.openURL('https://instagram.com/mfe_premoldados')}>
                <Text className="text-primary font-sora font-medium">Instagram</Text>
              </TouchableOpacity>
            </View>
          </MotionView>
        </View>
      </View>
    </MotionView>
  );
}