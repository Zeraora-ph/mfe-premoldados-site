import React, { useState, useEffect } from 'react';
// Imagens variantes do Cobogó
const cobogoVariantes = [
  require('../assets/images/produtos/Cobogó flor.png'),
  require('../assets/images/produtos/Cobogó anti-chuva.png'),
  require('../assets/images/produtos/Cobogó taco_chines.png'),
];

// Imagens variantes do Bloco de Vedação e suas medidas
const blocoVedacaoVariantes = [
  { img: require('../assets/images/produtos/Bloco 10.png'), medida: '10x19x39cm' },
  { img: require('../assets/images/produtos/Bloco 14.png'), medida: '14x19x39cm' },
  { img: require('../assets/images/produtos/Bloco 19.png'), medida: '19x19x39cm' },
];
import { View, Text, ScrollView, TouchableOpacity, Modal, Dimensions } from 'react-native';
import '../../mfe-premoldados-site/global-card-hover.css';
import Footer from '../components/Footer';
import { Image } from 'react-native';

const { width } = Dimensions.get('window');

// Dados dos produtos
// Imagens dos produtos
const produtoImagens = {
  "Bloco de Vedação": require('../assets/images/produtos/Bloco 14.png'),
  "Piso Grama": require('../assets/images/produtos/Piso Grama.webp'),
  "Laje Pré-Moldada": require('../assets/images/produtos/laje pre moldada.webp'),
  "Cobogó": require('../assets/images/produtos/Cobogó flor.png'),
  "Bloco Estrutural": require('../assets/images/produtos/Em breve.webp'),
  "Meio Fio": require('../assets/images/produtos/Meio Fio Liso-80x25.png'),
  "Canaleta": require('../assets/images/produtos/Canaleta 14.png'),
  "Mourão": require('../assets/images/produtos/Mourão.png'),
  // Placa de Muro agora terá variantes
  "Placa de Muro Reta": require('../assets/images/produtos/Capa de Muro Reta.webp'),
  "Placa de Muro Casinha": require('../assets/images/produtos/Capa de Muro Telhadinho.webp'),
};
// Função para abrir WhatsApp com mensagem personalizada
function abrirWhatsapp(produto) {
  const numero = '5521984148121'; // DDI+DDD+numero
    let texto = `Quero saber mais sobre esse produto: *${produto.nome}*\n`;  
  // Handle require() image object for web
  if (produto.imagem) {
    let imgUrl = '';
    if (typeof produto.imagem === 'string') {
      imgUrl = produto.imagem;
    } else if (produto.imagem.default) {
      imgUrl = produto.imagem.default;
    } else if (produto.imagem.uri) {
      imgUrl = produto.imagem.uri;
    }
    if (imgUrl) {
      // If not an absolute URL, try to build it
      if (!/^https?:\/\//.test(imgUrl)) {
        imgUrl = window.location.origin + (imgUrl.startsWith('/') ? imgUrl : '/' + imgUrl);
      }
      texto += `Imagem: ${imgUrl}`;
    }
  }
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
}
const produtos = [
  {
    id: 1,
    nome: "Bloco de Vedação",
    categoria: "Blocos",
    medidas: "14x19x39cm",
    descricao: "Resistência e praticidade para suas paredes com acabamento perfeito",
    imagem: produtoImagens["Bloco de Vedação"],
    placeholder: { color: "#8B8B8B", shape: "rectangle" }
  },
  {
    id: 2,
    nome: "Piso Grama",
    categoria: "Pisos",
    medidas: "50x50x8cm",
    descricao: "Solução ecológica e durável para estacionamentos e áreas verdes",
    imagem: produtoImagens["Piso Grama"],
    placeholder: { color: "#4A5D23", shape: "grid" }
  },
  {
    id: 3,
    nome: "Laje Pré-Moldada",
    categoria: "Lajes",
    medidas: "Sob-Medida",
    descricao: "Estrutura resistente com instalação rápida e economia de tempo",
    imagem: produtoImagens["Laje Pré-Moldada"],
    placeholder: { color: "#6B7280", shape: "beam" }
  },
  {
    id: 4,
    nome: "Cobogó",
    categoria: "Decorativos",
    medidas: "39x39x7cm",
    descricao: "Design moderno que combina ventilação e privacidade",
    imagem: produtoImagens["Cobogó"],
    placeholder: { color: "#0587F0", shape: "pattern" }
  },
  {
    id: 5,
    nome: "Bloco Estrutural",
    categoria: "Blocos",
    medidas: "14x19x39cm",
    descricao: "Em breve",
    imagem: produtoImagens["Bloco Estrutural"],
    placeholder: { color: "#374151", shape: "rectangle" }
  },
  {
    id: 6,
    nome: "Meio Fio",
    categoria: "Urbanos",
    medidas: "100x15x30cm",
    descricao: "Delimitação urbana com durabilidade e acabamento profissional",
    imagem: produtoImagens["Meio Fio"],
    placeholder: { color: "#9CA3AF", shape: "curb" }
  },
  {
    id: 7,
    nome: "Canaleta",
    categoria: "Estruturais",
    medidas: "14x19x39cm",
    descricao: "Utilizada como forma para vergas, cintas e elementos estruturais de concreto armado, facilitando a passagem de ferragens e concreto na alvenaria estrutural.",
    imagem: produtoImagens["Canaleta"],
    placeholder: { color: "#6B7280", shape: "channel" }
  },
  {
    id: 8,
    nome: "Mourão",
    categoria: "Estruturais",
    medidas: "12x12x280cm",
    descricao: "Sustentação robusta para cercas e estruturas diversas",
    imagem: produtoImagens["Mourão"],
    placeholder: { color: "#4B5563", shape: "post" }
  },
  {
    id: 9,
    nome: "Placa de Muro",
    categoria: "Muros",
    medidas: "17x80cm, 19x80cm, 23x80cm, 26x80cm",
    descricao: "Fechamento rápido e elegante para qualquer projeto",
    imagem: [produtoImagens["Placa de Muro Reta"], produtoImagens["Placa de Muro Casinha"]],
    placeholder: { color: "#D1D5DB", shape: "panel" },
    variantes: [
      { img: produtoImagens["Placa de Muro Reta"], nome: 'Reta' },
      { img: produtoImagens["Placa de Muro Casinha"], nome: 'Casinha' }
    ]
  }
];

// Componente de imagem do produto
const ProductImage = ({ imagem, size = 120, isCobogo, isBlocoVedacao, isPlacaMuro, placaMuroVariantes, onPlacaMuroIndex, onBlocoVedacaoIndex }) => {
  // Helper to get image src from require() or string
  const getImgSrc = (img) => {
    if (!img) return '';
    if (typeof img === 'string') return img;
    if (img.default) return img.default;
    if (img.uri) return img.uri;
    return '';
  };

  // Carrossel para variantes da Placa de Muro
  const [placaIndex, setPlacaIndex] = useState(0);
  const [placaFade, setPlacaFade] = useState(true);

  useEffect(() => {
    if (!isPlacaMuro) return;
    const variantes = placaMuroVariantes || [];
    if (variantes.length < 2) return;
    const interval = setInterval(() => {
      setPlacaFade(false);
      setTimeout(() => {
        setPlacaIndex((prev) => (prev + 1) % variantes.length);
        setPlacaFade(true);
      }, 600);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPlacaMuro, placaMuroVariantes]);

  useEffect(() => {
    if (isPlacaMuro && onPlacaMuroIndex) {
      onPlacaMuroIndex(placaIndex);
    }
  }, [placaIndex, isPlacaMuro, onPlacaMuroIndex]);
  if (isPlacaMuro && Array.isArray(placaMuroVariantes) && placaMuroVariantes.length > 0) {
    const variante = placaMuroVariantes[placaIndex];
    return (
      <div style={{ justifyContent: 'center', alignItems: 'center', width: size, height: size, display: 'flex' }}>
        <img
          src={getImgSrc(variante.img)}
          alt={`Placa de Muro ${variante.nome}`}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            borderRadius: 10,
            opacity: placaFade ? 1 : 0,
            transition: 'opacity 0.7s cubic-bezier(.4,0,.2,1)'
          }}
        />
      </div>
    );
  }
  // Carrossel para variantes do Cobogó e Bloco de Vedação com transição suave
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    if (!isCobogo && !isBlocoVedacao) return;
    const variantes = isCobogo ? cobogoVariantes : blocoVedacaoVariantes;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % variantes.length);
        setFade(true);
      }, 600); // fade-out mais lento
    }, 3500); // tempo de exibição maior
    return () => clearInterval(interval);
  }, [isCobogo, isBlocoVedacao]);

  useEffect(() => {
    if (isBlocoVedacao && onBlocoVedacaoIndex) {
      onBlocoVedacaoIndex(index);
    }
  }, [index, isBlocoVedacao, onBlocoVedacaoIndex]);

  if (isCobogo) {
    return (
      <div style={{ justifyContent: 'center', alignItems: 'center', width: size, height: size, display: 'flex' }}>
        <img
          src={getImgSrc(cobogoVariantes[index])}
          alt={'Cobogó'}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            borderRadius: 10,
            opacity: fade ? 1 : 0,
            transition: 'opacity 0.7s cubic-bezier(.4,0,.2,1)'
          }}
        />
      </div>
    );
  }
  if (isBlocoVedacao) {
    return (
      <div style={{ justifyContent: 'center', alignItems: 'center', width: size, height: size, display: 'flex' }}>
        <img
          src={getImgSrc(blocoVedacaoVariantes[index].img)}
          alt={'Bloco de Vedação'}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            borderRadius: 10,
            opacity: fade ? 1 : 0,
            transition: 'opacity 0.7s cubic-bezier(.4,0,.2,1)'
          }}
        />
      </div>
    );
  }
  return (
    <div style={{ justifyContent: 'center', alignItems: 'center', width: size, height: size, display: 'flex' }}>
      {imagem ? (
        Array.isArray(imagem) ? (
          <img
            src={getImgSrc(imagem[0])}
            alt="Produto"
            style={{ width: size, height: size, objectFit: 'contain', borderRadius: 10 }}
          />
        ) : (
          <img
            src={getImgSrc(imagem)}
            alt="Produto"
            style={{ width: size, height: size, objectFit: 'contain', borderRadius: 10 }}
          />
        )
      ) : (
        <div style={{ width: size, height: size, backgroundColor: '#e5e7eb', borderRadius: 10 }} />
      )}
    </div>
  );
};

// Card do produto
const ProductCard = ({ produto, onPress }) => {
  const [blocoIndex, setBlocoIndex] = useState(0);
  const [placaIndex, setPlacaIndex] = useState(0);
  const isBlocoVedacao = produto.nome === 'Bloco de Vedação';
  const isPlacaMuro = produto.nome === 'Placa de Muro';
  return (
    <div className="card-hover" onClick={() => onPress(produto)} style={{ width: 240, minHeight: 320, margin: 12, borderRadius: 12, background: '#fff', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid #f3f4f6', boxSizing: 'border-box' }}>
      <ProductImage
        imagem={produto.imagem}
        size={width > 768 ? 120 : 100}
        isCobogo={produto.nome === 'Cobogó'}
        isBlocoVedacao={isBlocoVedacao}
        onBlocoVedacaoIndex={isBlocoVedacao ? setBlocoIndex : undefined}
        isPlacaMuro={isPlacaMuro}
        placaMuroVariantes={isPlacaMuro ? produto.variantes : undefined}
        onPlacaMuroIndex={isPlacaMuro ? setPlacaIndex : undefined}
      />
      <div style={{ marginTop: 16, width: '100%' }}>
        <div style={{ fontSize: 18, fontWeight: 'bold', color: '#0587F0', marginBottom: 4, fontFamily: 'Sora' }}>{produto.nome}</div>
        {isBlocoVedacao ? (
          <div style={{ fontSize: 14, color: '#96A0AA', marginBottom: 8, fontFamily: 'Sora' }}>{blocoVedacaoVariantes[blocoIndex].medida}</div>
        ) : isPlacaMuro ? (
          <div style={{ fontSize: 14, color: '#96A0AA', marginBottom: 8, fontFamily: 'Sora' }}>{produto.medidas}</div>
        ) : (
          <div style={{ fontSize: 14, color: '#96A0AA', marginBottom: 8, fontFamily: 'Sora' }}>{produto.medidas}</div>
        )}
        <div className="card-details" style={{ fontSize: 14, color: '#96A0AA', lineHeight: '20px', fontFamily: 'Sora' }}>{produto.descricao}</div>
      </div>
    </div>
  );
};

// Modal de detalhes
const ProductModal = ({ produto, visible, onClose }) => {
  const [placaIndex, setPlacaIndex] = useState(0);
  const isPlacaMuro = produto?.nome === 'Placa de Muro';
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16
      }}>
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 24,
          maxWidth: 400,
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex',
        }}>
          {/* Imagem do produto, se houver */}
          {produto?.nome === 'Bloco de Vedação' ? (
            <>
              <ProductImage
                imagem={produto?.imagem}
                size={200}
                isBlocoVedacao={true}
              />
              <Text style={{ fontSize: 18, color: '#96A0AA', marginBottom: 8, fontFamily: 'Sora', textAlign: 'center' }} />
            </>
          ) : isPlacaMuro ? (
            <ProductImage
              imagem={produto?.imagem}
              size={200}
              isPlacaMuro={true}
              placaMuroVariantes={produto.variantes}
              onPlacaMuroIndex={setPlacaIndex}
            />
          ) : produto?.nome ? (
            <ProductImage
              imagem={produto?.imagem}
              size={200}
              isCobogo={produto?.nome === 'Cobogó'}
            />
          ) : null}
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0587F0', marginTop: 16, marginBottom: 8, fontFamily: 'Sora', textAlign: 'center' }}>
            {produto?.nome}
          </Text>
          {produto?.nome === 'Bloco de Vedação' ? (
            <Text style={{ fontSize: 18, color: '#96A0AA', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>
              10x19x39cm, 14x19x39cm, 19x19x39cm
            </Text>
          ) : isPlacaMuro ? (
            <Text style={{ fontSize: 18, color: '#96A0AA', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>
              17x80cm, 19x80cm, 23x80cm, 26x80cm
            </Text>
          ) : (
            <Text style={{ fontSize: 18, color: '#96A0AA', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>
              {produto?.medidas}
            </Text>
          )}
          <Text style={{ fontSize: 16, color: '#96A0AA', lineHeight: 24, marginBottom: 24, fontFamily: 'Sora', textAlign: 'center' }}>
            {produto?.descricao}
          </Text>
          {/* Botão WhatsApp sempre visível, mesmo se produto for null */}
          <TouchableOpacity
            onPress={() => produto && abrirWhatsapp(produto)}
            style={{
              backgroundColor: '#25D366',
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
              marginBottom: 12,
              marginTop: 4,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              justifyContent: 'center',
              opacity: produto ? 1 : 0.5,
              pointerEvents: produto ? 'auto' : 'none'
            }}
            accessibilityRole="button"
            accessibilityLabel={`Falar no WhatsApp sobre ${produto?.nome || 'produto'}`}
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: 22, height: 22, marginRight: 8 }} />
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Falar no WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onClose}
            style={{
              backgroundColor: '#0587F0',
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 8,
              width: '100%',
              marginTop: 4
            }}
            accessibilityRole="button"
            accessibilityLabel="Fechar detalhes do produto"
          >
            <Text style={{ color: '#FFFFFF', fontWeight: 'bold', textAlign: 'center', fontFamily: 'Sora' }}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default function CatalogoScreen({ navigation }) {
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
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={{ padding: 24 }}>
        <Text style={{
          fontSize: 40,
          fontWeight: 'bold',
          color: '#0587F0',
          textAlign: 'center',
          marginBottom: 16,
          fontFamily: 'Sora'
        }}>
          Catálogo
        </Text>
        <Text style={{
          color: '#96A0AA',
          textAlign: 'center',
          fontFamily: 'Sora',
          fontSize: 18
        }}>
          Conheça nossa linha completa de produtos
        </Text>
      </View>

      {/* Filtros */}
      <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
            {categorias.map((categoria) => (
              <TouchableOpacity
                key={categoria}
                onPress={() => setFiltroAtivo(categoria)}
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: filtroAtivo === categoria ? '#0587F0' : '#e5e7eb',
                  marginRight: 12
                }}
              >
                <Text style={{
                  fontFamily: 'Sora',
                  fontWeight: '500',
                  color: filtroAtivo === categoria ? '#FFFFFF' : '#96A0AA'
                }}>
                  {categoria}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Grid de produtos */}
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        paddingHorizontal: 8,
        paddingBottom: 32
      }}>
        {produtosFiltrados.map((produto) => (
          <ProductCard
            key={produto.id}
            produto={produto}
            onPress={abrirModal}
          />
        ))}
      </View>

      {/* Modal */}
      <ProductModal
        produto={produtoSelecionado}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
      
      <Footer navigation={navigation} />
    </ScrollView>
  );
}