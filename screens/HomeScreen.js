import React from 'react';
import Footer from '../components/Footer';
import '../../mfe-premoldados-site/global-card-hover.css';
// Card de produto elegante
const productImages = [
  require('../assets/images/produtos/Bloco 14.png'),
  require('../assets/images/produtos/laje pre moldada.webp'),
  require('../assets/images/produtos/Cobogó flor.png'),
];

const ProductCard = ({ title, description, navigation, width, image }) => {
  return (
    <div className="card-hover" onClick={() => navigation.navigate('Catalogo')} style={{ minWidth: width > 768 ? 320 : width - 60, maxWidth: 340, margin: 10, marginBottom: 20, borderRadius: 18, background: '#fff', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px solid #f3f4f6', boxSizing: 'border-box' }}>
      <div style={{ height: 140, backgroundColor: '#ffffff', borderRadius: 10, marginBottom: 18, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
        {image ? (
          <img src={image} style={{ width: 110, height: 110, objectFit: 'contain', borderRadius: 10 }} alt={title} />
        ) : (
          <div style={{ width: 110, height: 110, backgroundColor: '#e5e7eb', borderRadius: 10 }} />
        )}
      </div>
      <div style={{ fontSize: 22, fontWeight: 'bold', color: '#0587F0', marginBottom: 8, fontFamily: 'Sora', letterSpacing: 0.2 }}>{title}</div>
      <div className="card-details" style={{ color: '#96A0AA', marginBottom: 18, fontFamily: 'Sora', fontSize: 15, lineHeight: '22px' }}>{description}</div>
      <div className="card-extra">Saiba mais detalhes no catálogo</div>
      <button style={{ backgroundColor: '#0587F0', borderRadius: 8, padding: '12px 28px', alignSelf: 'flex-start', color: '#fff', fontWeight: 'bold', fontSize: 16, border: 'none', marginTop: 10 }}>Ver Detalhes</button>
    </div>
  );
};
// ...existing code...
// HomeScreen principal (web)
const produtos = [
  {
    title: 'Bloco de Vedação',
    description: 'Resistência e praticidade para suas paredes com acabamento perfeito'
  },
  {
    title: 'Laje Pré-Moldada',
    description: 'Rapidez e praticidade na construção, com alta resistência e fácil instalação.'
  },
  {
    title: 'Cobogó',
    description: 'Design e ventilação para ambientes internos e externos, com toque arquitetônico.'
  }
];

const HomeScreen = ({ navigation }) => {
  const width = window.innerWidth;
  return (
    <div style={{ width: '100%', minHeight: '100vh', position: 'relative', background: '#f9fafb' }}>
      <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
        <div style={{ zIndex: 10, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 64 }}>
          <div style={{ fontSize: width > 768 ? 56 : 32, fontWeight: 'bold', color: '#0587F0', textAlign: 'center', marginBottom: 24, fontFamily: 'Sora', lineHeight: width > 768 ? '64px' : '40px' }}>
            Solidez e Inovação<br />em Pré-Moldados
          </div>
          <div style={{ fontSize: width > 768 ? 24 : 18, color: '#96A0AA', textAlign: 'center', maxWidth: 600, marginBottom: 32, fontFamily: 'Sora', lineHeight: width > 768 ? '32px' : '24px' }}>
            Transformamos concreto em soluções inteligentes para sua construção
          </div>
          <button
            onClick={() => navigation.navigate('Catalogo')}
            style={{
              backgroundColor: '#0587F0',
              padding: '16px 32px',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 18,
              fontFamily: 'Sora',
              border: 'none',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              marginBottom: 24,
              cursor: 'pointer'
            }}
          >
            Explorar Catálogo
          </button>
        </div>

      {/* Produtos em Destaque */}
      <div style={{ padding: '64px 24px', maxWidth: 1400, margin: '0 auto' }}>
        <div style={{ fontSize: width > 768 ? 40 : 28, fontWeight: 'bold', color: '#0587F0', textAlign: 'center', marginBottom: 16, fontFamily: 'Sora' }}>
          Produtos em Destaque
        </div>
        <div style={{ color: '#96A0AA', textAlign: 'center', marginBottom: 48, fontFamily: 'Sora', fontSize: 18 }}>
          Conheça nossas principais soluções
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1200, margin: '0 auto' }}>
          {produtos.map((produto, index) => (
            <ProductCard
              key={index}
              title={produto.title}
              description={produto.description}
              navigation={navigation}
              width={width}
              image={productImages[index]}
            />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <button
            onClick={() => navigation.navigate('Catalogo')}
            style={{
              backgroundColor: '#0587F0',
              padding: '16px 32px',
              borderRadius: 12,
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 18,
              fontFamily: 'Sora',
              border: 'none',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
              cursor: 'pointer'
            }}
          >
            Ver Catálogo Completo
          </button>
        </div>
      </div>
      <Footer navigation={navigation} />
      </div>
    </div>
  );
};

export default HomeScreen;