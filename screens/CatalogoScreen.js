import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '../components/Footer';

const MotionView = motion(View);
const MotionText = motion(Text);
const MotionTouchableOpacity = motion(TouchableOpacity);

const { width } = Dimensions.get('window');

// Dados dos produtos
const produtos = [
  {
    id: 1,
    nome: "Bloco de Vedação",
    categoria: "Blocos",
    medidas: "14x19x39cm",
    descricao: "Resistência e praticidade para suas paredes com acabamento perfeito",
    placeholder: { color: "#8B8B8B", shape: "rectangle" }
  },
  {
    id: 2,
    nome: "Piso Grama",
    categoria: "Pisos",
    medidas: "50x50x8cm",
    descricao: "Solução ecológica e durável para estacionamentos e áreas verdes",
    placeholder: { color: "#4A5D23", shape: "grid" }
  },
  {
    id: 3,
    nome: "Laje Pré-Moldada",
    categoria: "Lajes",
    medidas: "12x25x500cm",
    descricao: "Estrutura resistente com instalação rápida e economia de tempo",
    placeholder: { color: "#6B7280", shape: "beam" }
  },
  {
    id: 4,
    nome: "Cobogó",
    categoria: "Decorativos",
    medidas: "39x39x7cm",
    descricao: "Design moderno que combina ventilação e privacidade",
    placeholder: { color: "#0587F0", shape: "pattern" }
  },
  {
    id: 5,
    nome: "Bloco Estrutural",
    categoria: "Blocos",
    medidas: "14x19x39cm",
    descricao: "Máxima resistência para construções que exigem segurança",
    placeholder: { color: "#374151", shape: "rectangle" }
  },
  {
    id: 6,
    nome: "Meio Fio",
    categoria: "Urbanos",
    medidas: "100x15x30cm",
    descricao: "Delimitação urbana com durabilidade e acabamento profissional",
    placeholder: { color: "#9CA3AF", shape: "curb" }
  },
  {
    id: 7,
    nome: "Canaleta",
    categoria: "Drenagem",
    medidas: "100x30x15cm",
    descricao: "Escoamento eficiente para águas pluviais e drenagem",
    placeholder: { color: "#6B7280", shape: "channel" }
  },
  {
    id: 8,
    nome: "Mourão",
    categoria: "Estruturais",
    medidas: "12x12x280cm",
    descricao: "Sustentação robusta para cercas e estruturas diversas",
    placeholder: { color: "#4B5563", shape: "post" }
  },
  {
    id: 9,
    nome: "Placa de Muro",
    categoria: "Muros",
    medidas: "200x50x5cm",
    descricao: "Fechamento rápido e elegante para qualquer projeto",
    placeholder: { color: "#D1D5DB", shape: "panel" }
  }
];

// Componente de placeholder visual
const ProductPlaceholder = ({ color, shape, size = 120 }) => {
  const shapes = {
    rectangle: <View className="w-full h-full rounded-md" style={{ backgroundColor: color }} />,
    grid: (
      <View className="w-full h-full rounded-md flex-row flex-wrap" style={{ backgroundColor: color }}>
        {[...Array(9)].map((_, i) => (
          <View key={i} className="w-1/3 h-1/3 border border-white opacity-60" />
        ))}
      </View>
    ),
    beam: <View className="w-full h-6 rounded-sm mt-12" style={{ backgroundColor: color }} />,
    pattern: (
      <View className="w-full h-full rounded-md justify-center items-center" style={{ backgroundColor: color }}>
        <View className="w-8 h-8 border-2 border-white rounded-full" />
      </View>
    ),
    curb: <View className="w-full h-8 rounded-t-lg mt-16" style={{ backgroundColor: color }} />,
    channel: (
      <View className="w-full h-full rounded-md justify-end" style={{ backgroundColor: color }}>
        <View className="w-full h-4 bg-blue-200 rounded-b-md" />
      </View>
    ),
    post: <View className="w-6 h-full rounded-sm mx-auto" style={{ backgroundColor: color }} />,
    panel: <View className="w-full h-full rounded-md" style={{ backgroundColor: color }} />
  };

  return (
    <View className="justify-center items-center" style={{ width: size, height: size }}>
      {shapes[shape]}
    </View>
  );
};

// Card do produto
const ProductCard = ({ produto, onPress, index }) => (
  <MotionTouchableOpacity
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -5, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onPress={() => onPress(produto)}
    className="bg-neutral rounded-xl shadow-lg p-4 m-2 border border-gray-100"
    style={{ width: width > 768 ? 280 : (width - 60) / 2 }}
  >
    <ProductPlaceholder 
      color={produto.placeholder.color} 
      shape={produto.placeholder.shape}
      size={width > 768 ? 120 : 100}
    />
    
    <View className="mt-4">
      <Text className="text-lg font-bold text-primary mb-1 font-sora">{produto.nome}</Text>
      <Text className="text-sm text-secondary mb-2 font-sora">{produto.medidas}</Text>
      <Text className="text-sm text-secondary leading-relaxed font-sora" numberOfLines={2}>
        {produto.descricao}
      </Text>
    </View>
  </MotionTouchableOpacity>
);

// Modal de detalhes
const ProductModal = ({ produto, visible, onClose }) => (
  <Modal visible={visible} transparent animationType="fade">
    <View className="flex-1 bg-black bg-opacity-50 justify-center items-center p-4">
      <MotionView
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-neutral rounded-xl p-6 max-w-md w-full"
      >
        <ProductPlaceholder 
          color={produto?.placeholder?.color} 
          shape={produto?.placeholder?.shape}
          size={200}
        />
        
        <Text className="text-2xl font-bold text-primary mt-4 mb-2 font-sora text-center">
          {produto?.nome}
        </Text>
        
        <Text className="text-lg text-secondary mb-4 font-sora text-center">
          {produto?.medidas}
        </Text>
        
        <Text className="text-base text-secondary leading-relaxed mb-6 font-sora text-center">
          {produto?.descricao}
        </Text>
        
        <MotionTouchableOpacity
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onPress={onClose}
          className="bg-primary px-6 py-3 rounded-lg focus-visible"
          accessibilityRole="button"
          accessibilityLabel="Fechar detalhes do produto"
        >
          <Text className="text-neutral font-bold text-center font-sora">Fechar</Text>
        </MotionTouchableOpacity>
      </MotionView>
    </View>
  </Modal>
);

export default function CatalogoScreen() {
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const categorias = ['Todos', ...new Set(produtos.map(p => p.categoria))];
  
  const produtosFiltrados = filtroAtivo === 'Todos' 
    ? produtos 
    : produtos.filter(p => p.categoria === filtroAtivo);

  const abrirModal = (produto) => {
    setProdutoSelecionado(produto);
    setModalVisible(true);
  };

  return (
    <ScrollView className="flex-1 bg-neutral" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <MotionView
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6"
      >
        <Text className="text-4xl md:text-5xl font-bold text-primary text-center mb-4 font-sora">
          Catálogo
        </Text>
        <Text className="text-secondary text-center font-sora text-lg">
          Conheça nossa linha completa de produtos
        </Text>
      </MotionView>

      {/* Filtros */}
      <MotionView
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="px-4 mb-6"
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row space-x-3 px-2">
            {categorias.map((categoria) => (
              <TouchableOpacity
                key={categoria}
                onPress={() => setFiltroAtivo(categoria)}
                className={`px-4 py-2 rounded-full ${
                  filtroAtivo === categoria ? 'bg-primary' : 'bg-gray-200'
                }`}
              >
                <Text className={`font-sora font-medium ${
                  filtroAtivo === categoria ? 'text-neutral' : 'text-secondary'
                }`}>
                  {categoria}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </MotionView>

      {/* Grid de produtos */}
      <View className="flex-row flex-wrap justify-center px-2 pb-8">
        <AnimatePresence>
          {produtosFiltrados.map((produto, index) => (
            <ProductCard
              key={produto.id}
              produto={produto}
              onPress={abrirModal}
              index={index}
            />
          ))}
        </AnimatePresence>
      </View>

      {/* Modal */}
      <ProductModal
        produto={produtoSelecionado}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
      
      <Footer />
    </ScrollView>
  );
}