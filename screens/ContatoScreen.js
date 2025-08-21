import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Linking, Alert, Platform } from 'react-native';
import { motion } from 'framer-motion';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import Footer from '../components/Footer';

const MotionView = motion(View);
const MotionText = motion(Text);
const MotionTouchableOpacity = motion(TouchableOpacity);

// Configuração do mapa
const mapContainerStyle = {
  width: '100%',
  height: 300
};

const center = {
  lat: -22.6094, // Coordenadas aproximadas de Xerém/RJ
  lng: -43.2844
};

// Componente de campo do formulário
const FormField = ({ label, value, onChangeText, multiline = false, placeholder }) => (
  <MotionView
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-4"
  >
    <Text className="text-primary font-bold mb-2 font-sora">{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      numberOfLines={multiline ? 4 : 1}
      className="border border-gray-300 rounded-lg p-3 font-sora text-secondary bg-neutral"
      style={{ 
        textAlignVertical: multiline ? 'top' : 'center',
        minHeight: multiline ? 100 : 50
      }}
    />
  </MotionView>
);

// Componente de informação de contato
const ContactInfo = ({ icon, title, content, onPress, delay }) => (
  <MotionView
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="bg-neutral rounded-xl shadow-md p-4 mb-4 border border-gray-100"
  >
    <View className="flex-row items-center">
      <View className="w-12 h-12 bg-primary rounded-lg justify-center items-center mr-4">
        <Text className="text-neutral text-lg">{icon}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-lg font-bold text-primary font-sora">{title}</Text>
        {onPress ? (
          <TouchableOpacity onPress={onPress}>
            <Text className="text-secondary font-sora underline">{content}</Text>
          </TouchableOpacity>
        ) : (
          <Text className="text-secondary font-sora">{content}</Text>
        )}
      </View>
    </View>
  </MotionView>
);

export default function ContatoScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleEnviar = async () => {
    if (!nome || !email || !mensagem) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setEnviando(true);
    
    // Simular envio
    setTimeout(() => {
      setEnviando(false);
      Alert.alert('Sucesso', 'Mensagem enviada com sucesso!');
      setNome('');
      setEmail('');
      setMensagem('');
    }, 2000);
  };

  const handlePhonePress = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:mfelajes@gmail.com');
  };

  const handleInstagramPress = () => {
    Linking.openURL('https://instagram.com/mfe_premoldados');
  };

  const handleAddressPress = () => {
    const address = 'Estrada Rio Douro, 3321, Xerém/RJ';
    Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(address)}`);
  };

  return (
    <ScrollView className="flex-1 bg-gray-50" showsVerticalScrollIndicator={false}>
      {/* Header */}
      <MotionView
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-neutral p-6 shadow-sm"
      >
        <Text className="text-4xl md:text-5xl font-bold text-primary text-center mb-2 font-sora">
          Contato
        </Text>
        <Text className="text-secondary text-center font-sora text-lg">
          Entre em contato conosco
        </Text>
      </MotionView>

      <View className="p-6">
        {/* Formulário */}
        <MotionView
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-neutral rounded-xl shadow-lg p-6 mb-8"
        >
          <Text className="text-2xl font-bold text-primary mb-6 font-sora text-center">
            Envie sua Mensagem
          </Text>

          <FormField
            label="Nome"
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome completo"
          />

          <FormField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
          />

          <FormField
            label="Mensagem"
            value={mensagem}
            onChangeText={setMensagem}
            multiline
            placeholder="Descreva seu projeto ou dúvida..."
          />

          <MotionTouchableOpacity
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={enviando ? { scale: [1, 1.05, 1] } : {}}
            transition={enviando ? { repeat: Infinity, duration: 1 } : {}}
            onPress={handleEnviar}
            disabled={enviando}
            className={`${enviando ? 'bg-secondary' : 'bg-primary'} px-6 py-4 rounded-lg shadow-lg`}
          >
            <Text className="text-neutral font-bold text-center font-sora text-lg">
              {enviando ? 'Enviando...' : 'Enviar Mensagem'}
            </Text>
          </MotionTouchableOpacity>
        </MotionView>

        {/* Informações de Contato */}
        <MotionView
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-8"
        >
          <Text className="text-2xl font-bold text-primary mb-6 font-sora text-center">
            Informações de Contato
          </Text>

          <ContactInfo
            icon="📞"
            title="Telefones"
            content="(21) 98414-8121 / (21) 98510-9827"
            onPress={() => handlePhonePress('21984148121')}
            delay={0.1}
          />

          <ContactInfo
            icon="✉️"
            title="Email"
            content="mfelajes@gmail.com"
            onPress={handleEmailPress}
            delay={0.2}
          />

          <ContactInfo
            icon="📍"
            title="Endereço"
            content="Estrada Rio Douro, 3321, Xerém/RJ"
            onPress={handleAddressPress}
            delay={0.3}
          />

          <ContactInfo
            icon="📱"
            title="Instagram"
            content="@mfe_premoldados"
            onPress={handleInstagramPress}
            delay={0.4}
          />
        </MotionView>

        {/* Mapa */}
        <MotionView
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-neutral rounded-xl shadow-lg overflow-hidden mb-8"
        >
          <Text className="text-2xl font-bold text-primary p-6 pb-4 font-sora text-center">
            Nossa Localização
          </Text>
          
          {Platform.OS === 'web' ? (
            <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={15}
              >
                <Marker position={center} />
              </GoogleMap>
            </LoadScript>
          ) : (
            <View className="h-72 bg-gray-200 justify-center items-center">
              <Text className="text-secondary font-sora text-center">
                Mapa disponível na versão web
              </Text>
              <TouchableOpacity
                onPress={handleAddressPress}
                className="bg-primary px-4 py-2 rounded-lg mt-4"
              >
                <Text className="text-neutral font-bold font-sora">Ver no Maps</Text>
              </TouchableOpacity>
            </View>
          )}
        </MotionView>
      </View>
      
      <Footer />
    </ScrollView>
  );
}