import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
// import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import Footer from '../components/Footer';



export default function SobreScreen({ navigation }) {


  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} showsVerticalScrollIndicator={false}>
      <View>
        {/* Header */}
        <View style={{
          paddingVertical: 64,
          paddingHorizontal: 24,
          alignItems: 'center',
          position: 'relative'
        }}>
          {/* Ícones geométricos de fundo */}
          <View style={{ position: 'absolute', top: 40, right: 40, width: 40, height: 40, backgroundColor: '#0587F0', opacity: 0.1, borderRadius: 8 }} />
          <View style={{ position: 'absolute', top: 80, left: 60, width: 50, height: 50, backgroundColor: '#0587F0', opacity: 0.08, borderRadius: 25 }} />
          <View style={{ position: 'absolute', bottom: 60, right: 80, width: 35, height: 35, backgroundColor: '#0587F0', opacity: 0.12, borderRadius: 6, transform: [{ rotate: '45deg' }] }} />

          <Text style={{
            fontSize: 48,
            fontWeight: 'bold',
            color: '#0587F0',
            textAlign: 'center',
            marginBottom: 32,
            fontFamily: 'Sora',
            zIndex: 10
          }}>
            Sobre Nós
          </Text>
        </View>

        {/* Texto principal */}
        <View style={{
          paddingHorizontal: 24,
          marginBottom: 48,
          alignItems: 'center',
          width: '100%',
        }}>
          <Text style={{
            fontSize: 20,
            color: '#96A0AA',
            lineHeight: 30,
            textAlign: 'center',
            maxWidth: 800,
            alignSelf: 'center',
            fontFamily: 'Sora'
          }}>
            A MFE Pré Moldados representa solidez, eficiência e confiabilidade na construção civil. 
            Especializada em concreto pré-moldado, une experiência e inovação.
          </Text>
        </View>


        {/* Mini-mapa Google Maps no topo */}
        <View style={{ paddingHorizontal: 0, marginBottom: 48, alignItems: 'center', width: '100%' }}>
          <Text style={{ fontSize: 32, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Onde Estamos</Text>
          <div style={{ width: '100%', maxWidth: 900, margin: '0 auto', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 16px #0002', marginBottom: 20 }}>
            <iframe
              title="Mapa Localização MFE"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.073282365654!2d-43.33801962466944!3d-22.82796407931209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9965e2e2e2e2e2e3%3A0x6e2e2e2e2e2e2e2e!2sEstrada%20Rio%20Douro%2C%203321%20-%20Xer%C3%A9m%2C%20Duque%20de%20Caxias%20-%20RJ%2C%2025250-000!5e0!3m2!1spt-BR!2sbr!4v1692812345678!5m2!1spt-BR!2sbr"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <TouchableOpacity
            onPress={() => window.open('https://maps.app.goo.gl/z3jEAUzQyz3KS11S6', '_blank')}
            style={{
              backgroundColor: '#0587F0',
              paddingHorizontal: 32,
              paddingVertical: 16,
              borderRadius: 10,
              marginBottom: 16,
              marginTop: 8
            }}
            accessibilityRole="button"
            accessibilityLabel="Abrir localização no Google Maps"
          >
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 18 }}>Ver no Google Maps</Text>
          </TouchableOpacity>
        </View>

        {/* Missão, Visão, Valores, Diferenciais e Detalhes */}
        <View style={{ paddingHorizontal: 24, marginBottom: 48, alignItems: 'center', width: '100%' }}>
          <Text style={{ fontSize: 28, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Missão</Text>
          <Text style={{ fontSize: 18, color: '#96A0AA', lineHeight: 28, marginBottom: 24, fontFamily: 'Sora', textAlign: 'center', maxWidth: 800 }}>
            Oferecer soluções em concreto pré-moldado com qualidade, agilidade e atendimento personalizado, contribuindo para o sucesso das obras dos nossos clientes.
          </Text>
          <Text style={{ fontSize: 28, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Visão</Text>
          <Text style={{ fontSize: 18, color: '#96A0AA', lineHeight: 28, marginBottom: 24, fontFamily: 'Sora', textAlign: 'center', maxWidth: 800 }}>
            Ser referência em pré-moldados no estado do Rio de Janeiro, reconhecida pela inovação, confiança e excelência no atendimento.
          </Text>
          <Text style={{ fontSize: 28, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Valores</Text>
          <Text style={{ fontSize: 18, color: '#96A0AA', lineHeight: 28, marginBottom: 24, fontFamily: 'Sora', textAlign: 'center', maxWidth: 800 }}>
            Ética, respeito, compromisso com o cliente, inovação, qualidade e responsabilidade socioambiental.
          </Text>
          <Text style={{ fontSize: 28, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Diferenciais</Text>
          <Text style={{ fontSize: 18, color: '#96A0AA', lineHeight: 28, marginBottom: 32, fontFamily: 'Sora', textAlign: 'center', maxWidth: 800 }}>
            • Equipe experiente e qualificada<br/>
            • Atendimento consultivo<br/>
            • Entrega rápida e segura<br/>
            • Produtos sob medida para sua necessidade<br/>
            • Compromisso com prazos e qualidade
          </Text>
          <Text style={{ fontSize: 28, color: '#0587F0', fontWeight: 'bold', marginBottom: 16, fontFamily: 'Sora', textAlign: 'center' }}>Nossa Estrutura</Text>
          <Text style={{ fontSize: 18, color: '#96A0AA', lineHeight: 28, marginBottom: 32, fontFamily: 'Sora', textAlign: 'center', maxWidth: 800 }}>
            Contamos com parque fabril próprio, frota de entrega e equipe técnica especializada para garantir qualidade e agilidade em cada etapa do seu projeto.
          </Text>
        </View>
      </View>
      <Footer navigation={navigation} />
    </ScrollView>
  );
}