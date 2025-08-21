import React, { useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigation } from '@react-navigation/native';
import Footer from '../components/Footer';

const MotionView = motion(View);
const MotionText = motion(Text);
const MotionTouchableOpacity = motion(TouchableOpacity);

const { width } = Dimensions.get('window');

// Componente de overlay geométrico
const GeometricOverlay = () => {
  const scrollRef = useRef(null);
  const { scrollY } = useScroll({ container: scrollRef });
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -30]);
  const rotate = useTransform(scrollY, [0, 300], [0, 10]);

  return (
    <View className="absolute inset-0 overflow-hidden">
      <MotionView 
        style={{ y: y1, rotate }}
        className="absolute -top-20 -right-20 w-40 h-40 bg-primary opacity-10 rounded-3xl transform rotate-45"
      />
      <MotionView 
        style={{ y: y2 }}
        className="absolute top-32 -left-16 w-32 h-32 bg-primary opacity-5 rounded-2xl transform -rotate-12"
      />
      <MotionView 
        style={{ y: y1 }}
        className="absolute bottom-20 right-10 w-24 h-24 bg-primary opacity-8 rounded-xl transform rotate-12"
      />
    </View>
  );
};

// Card de produto
const ProductCard = ({ title, description, delay }) => {
  const navigation = useNavigation();
  
  return (
    <MotionView
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, type: "spring" }}
      className="bg-neutral rounded-xl shadow-lg p-6 mx-2 mb-4 border border-gray-100"
      style={{ minWidth: width > 768 ? 300 : width - 80 }}
    >
      <View className="h-32 bg-gray-100 rounded-lg mb-4 justify-center items-center">
        <View className="w-16 h-16 bg-primary opacity-20 rounded-lg" />
      </View>
      <Text className="text-xl font-bold text-primary mb-2 font-sora">{title}</Text>
      <Text className="text-secondary mb-4 font-sora text-sm leading-relaxed">{description}</Text>
      <MotionTouchableOpacity
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onPress={() => navigation.navigate('Catalogo')}
        className="bg-primary px-4 py-2 rounded-lg focus-visible"
        accessibilityRole="button"
        accessibilityLabel={`Ver detalhes do produto ${title}`}
      >
        <Text className="text-neutral font-bold text-center font-sora">Ver Detalhes</Text>
      </MotionTouchableOpacity>
    </MotionView>
  );
};

export default function HomeScreen() {
  const navigation = useNavigation();
  const scrollRef = useRef(null);
  const { scrollY } = useScroll({ container: scrollRef });
  const heroY = useTransform(scrollY, [0, 300], [0, -100]);

  const produtos = [
    {
      title: "Piso Grama",
      description: "Peças vazadas ideais para estacionamentos e áreas verdes, permitindo drenagem natural."
    },
    {
      title: "Laje Pré-Moldada",
      description: "Estruturas resistentes e duráveis para construção civil com instalação rápida."
    },
    {
      title: "Cobogó",
      description: "Elementos vazados decorativos que combinam funcionalidade e design moderno."
    }
  ];

  return (
    <ScrollView ref={scrollRef} className="flex-1 bg-neutral" showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <MotionView 
        style={{ y: heroY }}
        className="relative min-h-screen justify-center items-center px-6"
      >
        <GeometricOverlay />
        
        <MotionView
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="z-10 items-center"
        >
          <MotionText 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
            className="text-4xl md:text-7xl font-bold text-primary text-center mb-6 font-sora leading-tight"
          >
            Solidez e Inovação{"\n"}em Pré-Moldados
          </MotionText>
          
          <MotionText 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg md:text-2xl text-secondary text-center max-w-3xl mb-8 font-sora leading-relaxed"
          >
            Transformamos concreto em soluções inteligentes para sua construção
          </MotionText>
          
          <MotionTouchableOpacity
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onPress={() => navigation.navigate('Catalogo')}
            className="bg-primary px-8 py-4 rounded-xl shadow-lg focus-visible"
            accessibilityRole="button"
            accessibilityLabel="Explorar catálogo de produtos"
          >
            <Text className="text-neutral font-bold text-lg font-sora">Explorar Catálogo</Text>
          </MotionTouchableOpacity>
        </MotionView>
      </MotionView>

      {/* Produtos em Destaque */}
      <MotionView 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="py-16 px-6"
      >
        <MotionText 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-primary text-center mb-4 font-sora"
        >
          Produtos em Destaque
        </MotionText>
        
        <MotionText 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-secondary text-center mb-12 font-sora text-lg"
        >
          Conheça nossas principais soluções
        </MotionText>

        <View className="flex-row flex-wrap justify-center max-w-6xl mx-auto">
          {produtos.map((produto, index) => (
            <ProductCard 
              key={index}
              title={produto.title}
              description={produto.description}
              delay={index * 0.2}
            />
          ))}
        </View>

        <MotionView
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="items-center mt-12"
        >
          <MotionTouchableOpacity
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onPress={() => navigation.navigate('Catalogo')}
            className="bg-primary px-8 py-4 rounded-xl shadow-lg focus-visible"
            accessibilityRole="button"
            accessibilityLabel="Ver catálogo completo de produtos"
          >
            <Text className="text-neutral font-bold text-lg font-sora">Ver Catálogo Completo</Text>
          </MotionTouchableOpacity>
        </MotionView>
      </MotionView>
      
      <Footer />
    </ScrollView>
  );
}