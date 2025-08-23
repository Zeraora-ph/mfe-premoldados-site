import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Linking, Alert, Platform } from 'react-native';
import Footer from '../components/Footer';
import { FiPhone, FiMapPin } from 'react-icons/fi';

// Componente de campo do formulário
const FormField = ({ label, value, onChangeText, multiline = false, placeholder }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={{
      color: '#0587F0',
      fontWeight: 'bold',
      marginBottom: 8,
      fontFamily: 'Sora'
    }}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      numberOfLines={multiline ? 4 : 1}
      style={{
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 8,
        padding: 12,
        fontFamily: 'Sora',
        color: '#96A0AA',
        backgroundColor: '#FFFFFF',
        textAlignVertical: multiline ? 'top' : 'center',
        minHeight: multiline ? 100 : 50
      }}
    />
  </View>
);

// Componente de informação de contato
const ContactInfo = ({ icon, title, content, onPress }) => (
  <View style={{
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#f3f4f6'
  }}>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={{
        width: 48,
        height: 48,
        backgroundColor: '#0587F0',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16
      }}>
        {icon}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#0587F0',
          fontFamily: 'Sora'
        }}>{title}</Text>
        {onPress ? (
          <TouchableOpacity onPress={onPress}>
            <Text style={{
              color: '#96A0AA',
              fontFamily: 'Sora',
              textDecorationLine: 'underline'
            }}>{content}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={{
            color: '#96A0AA',
            fontFamily: 'Sora'
          }}>{content}</Text>
        )}
      </View>
    </View>
  </View>
);

export default function ContatoScreen({ navigation }) {

  // Redirecionamento WhatsApp
  const handleWhatsappPress = () => {
    const numero = '5521984148121';
    const texto = encodeURIComponent('Olá! Gostaria de falar com a MFE Pré-Moldados.');
    window.open(`https://wa.me/${numero}?text=${texto}`, '_blank');
  };

  const handlePhonePress = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmailPress = () => {
    window.open('mailto:mfelajes@gmail.com', '_blank');
  };

  const handleInstagramPress = () => {
    window.open('https://instagram.com/mfe_premoldados', '_blank');
  };

  const handleAddressPress = () => {
    const address = 'Estrada Rio Douro, 3321, Xerém/RJ';
    Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(address)}`);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9fafb' }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={{
        backgroundColor: '#FFFFFF',
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2
      }}>
        <Text style={{
          fontSize: 40,
          fontWeight: 'bold',
          color: '#0587F0',
          textAlign: 'center',
          marginBottom: 8,
          fontFamily: 'Sora'
        }}>
          Contato
        </Text>
        <Text style={{
          color: '#96A0AA',
          textAlign: 'center',
          fontFamily: 'Sora',
          fontSize: 18
        }}>
          Entre em contato conosco
        </Text>
      </View>

      <View style={{ padding: 24 }}>
        {/* Botão WhatsApp */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 4,
          padding: 24,
          marginBottom: 32,
          alignItems: 'center',
        }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#0587F0',
            marginBottom: 24,
            fontFamily: 'Sora',
            textAlign: 'center'
          }}>
            Atendimento rápido pelo WhatsApp
          </Text>
          <TouchableOpacity
            onPress={handleWhatsappPress}
            style={{
              backgroundColor: '#25D366',
              paddingHorizontal: 32,
              paddingVertical: 16,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              marginBottom: 8
            }}
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: 28, height: 28, marginRight: 12 }} />
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>Falar no WhatsApp</Text>
          </TouchableOpacity>
        </View>

        {/* Informações de Contato */}
        <View style={{ marginBottom: 32 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#0587F0',
            marginBottom: 24,
            fontFamily: 'Sora',
            textAlign: 'center'
          }}>
            Informações de Contato
          </Text>


          <ContactInfo
            icon={<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: 24, height: 24 }} />}
            title="WhatsApp"
            content="(21) 98414-8121"
            onPress={handleWhatsappPress}
          />
          <ContactInfo
            icon={<img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Mail_%28iOS%29.svg" alt="Email" style={{ width: 24, height: 24 }} />}
            title="Email"
            content="mfelajes@gmail.com"
            onPress={handleEmailPress}
          />
          <ContactInfo
            icon={<FiPhone size={24} color="#fff" />}
            title="Telefone Secundário"
            content="(21) 98510-9827"
            onPress={() => handlePhonePress('21985109827')}
          />
          <ContactInfo
            icon={<img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" style={{ width: 24, height: 24 }} />}
            title="Instagram"
            content="@mfe_premoldados"
            onPress={handleInstagramPress}
          />
          <ContactInfo
            icon={<FiMapPin size={24} color="#fff" />}
            title="Endereço"
            content="Estrada Rio Douro, 3321, Xerém/RJ"
            onPress={handleAddressPress}
          />
        </View>

        {/* Mapa */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 4,
          overflow: 'hidden',
          marginBottom: 32
        }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#0587F0',
            padding: 24,
            paddingBottom: 16,
            fontFamily: 'Sora',
            textAlign: 'center'
          }}>
            Nossa Localização
          </Text>
          
          <View style={{
            height: 200,
            backgroundColor: '#e5e7eb',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Text style={{
              color: '#96A0AA',
              fontFamily: 'Sora',
              textAlign: 'center',
              marginBottom: 16
            }}>
              Clique para ver no Google Maps
            </Text>
            <TouchableOpacity
              onPress={handleAddressPress}
              style={{
                backgroundColor: '#0587F0',
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 8
              }}
            >
              <Text style={{
                color: '#FFFFFF',
                fontWeight: 'bold',
                fontFamily: 'Sora'
              }}>Ver no Maps</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      <Footer navigation={navigation} />
    </ScrollView>
  );
}