import React from 'react';
import { View, Text, ScrollView, Linking, TouchableOpacity } from 'react-native';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

const MotionView = motion(View);
const MotionText = motion(Text);
const MotionTouchableOpacity = motion(TouchableOpacity);

// Ícones geométricos animados
const GeometricIcon = ({ delay, size = 60, shape = 'square' }) => {
  const shapeVariants = {
    square: "rounded-lg",
    circle: "rounded-full", 
    diamond: "rounded-md transform rotate-45"
  };

  return (
    <MotionView
      initial={{ scale: 0, rotate: -180, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 0.8 }}
      transition={{ 
        duration: 1.2, 
        delay, 
        type: "spring", 
        bounce: 0.6 
      }}
      className={`bg-primary ${shapeVariants[shape]} shadow-lg`}
      style={{ width: size, height: size }}
    />
  );
};

// Componente de contato
const ContactItem = ({ icon, title, content, onPress, delay }) => (
  <MotionView
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay }}
    className="bg-neutral rounded-xl shadow-md p-6 mb-4 border border-gray-100"
  >
    <View className="flex-row items-center mb-3">
      <View className="w-12 h-12 bg-primary rounded-lg justify-center items-center mr-4">
        {icon}
      </View>
      <Text className="text-xl font-bold text-primary font-sora">{title}</Text>
    </View>
    {onPress ? (
      <MotionTouchableOpacity
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onPress={onPress}
      >
        <Text className="text-secondary font-sora text-base leading-relaxed underline">
          {content}
        </Text>
      </MotionTouchableOpacity>
    ) : (
      <Text className="text-secondary font-sora text-base leading-relaxed">
        {content}
      </Text>
    )}
  </MotionView>
);

export default function SobreScreen() {
  const handlePhonePress = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:mfelajes@gmail.com');
  };

  const handleAddressPress = () => {
    const address = 'Estrada Rio Douro, 3321, Xerém/RJ';
    Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(address)}`);
  };

  return (
    <ScrollView className="flex-1 bg-neutral" showsVerticalScrollIndicator={false}>
      {/* Header com ícones geométricos */}
      <MotionView className="relative py-16 px-6 items-center">
        {/* Ícones geométricos de fundo */}
        <View className="absolute inset-0 justify-center items-center">
          <View className="flex-row space-x-8 mb-8">
            <GeometricIcon delay={0.2} shape="square" size={40} />
            <GeometricIcon delay={0.4} shape="circle" size={50} />
            <GeometricIcon delay={0.6} shape="diamond" size={35} />
          </View>
          <View className="flex-row space-x-12">
            <GeometricIcon delay={0.8} shape="circle" size={30} />
            <GeometricIcon delay={1.0} shape="square" size={45} />
          </View>
        </View>

        {/* Título principal */}
        <MotionText
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl md:text-6xl font-bold text-primary text-center mb-8 font-sora z-10"
        >
          Sobre Nós
        </MotionText>
      </MotionView>

      {/* Texto principal */}
      <MotionView 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="px-6 mb-12"
      >
        <MotionText 
          className="text-lg md:text-xl text-secondary leading-relaxed text-center max-w-4xl mx-auto font-sora"
        >
          A MFE Pré Moldados representa solidez, eficiência e confiabilidade na construção civil. 
          Especializada em concreto pré-moldado, une experiência e inovação.
        </MotionText>
      </MotionView>

      {/* Seção de contatos */}
      <MotionView 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="px-6 pb-16"
      >
        <MotionText
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-primary text-center mb-8 font-sora"
        >
          Entre em Contato
        </MotionText>

        <View className="max-w-2xl mx-auto">
          <ContactItem
            icon={<Text className="text-neutral text-lg font-bold">📞</Text>}
            title="Telefones"
            content="(21) 98414-8121 / (21) 98510-9827"
            onPress={() => handlePhonePress('21984148121')}
            delay={0.2}
          />

          <ContactItem
            icon={<Text className="text-neutral text-lg font-bold">✉️</Text>}
            title="Email"
            content="mfelajes@gmail.com"
            onPress={handleEmailPress}
            delay={0.4}
          />

          <ContactItem
            icon={<Text className="text-neutral text-lg font-bold">📍</Text>}
            title="Endereço"
            content="Estrada Rio Douro, 3321, Xerém/RJ"
            onPress={handleAddressPress}
            delay={0.6}
          />
        </View>

        {/* CTA final */}
        <MotionView
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="items-center mt-12"
        >
          <MotionTouchableOpacity
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onPress={() => handlePhonePress('21984148121')}
            className="bg-primary px-8 py-4 rounded-xl shadow-lg focus-visible"
            accessibilityRole="button"
            accessibilityLabel="Solicitar orçamento por telefone"
          >
            <Text className="text-neutral font-bold text-lg font-sora">Solicitar Orçamento</Text>
          </MotionTouchableOpacity>
        </MotionView>
      </MotionView>
      
      <Footer />
    </ScrollView>
  );
}