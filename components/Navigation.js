import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function Navigation() {
  const navigation = useNavigation();
  const route = useRoute();

  const navItems = [
  { name: 'Início', screen: 'Início' },
    { name: 'Sobre', screen: 'Sobre' },
    { name: 'Catálogo', screen: 'Catalogo' },
    { name: 'Contato', screen: 'Contato' },
  ];

  return (
    <View className="bg-neutral shadow-md">
      <View className="flex-row justify-center md:justify-start items-center p-4 max-w-6xl mx-auto">
        <Text className="text-2xl font-bold text-primary mr-8 font-sora">
          MFE
        </Text>
        <View className="flex-row space-x-6">
          {navItems.map((item) => (
            <TouchableOpacity
              key={item.screen}
              onPress={() => navigation.navigate(item.screen)}
              className={`px-4 py-2 rounded-md ${
                route.name === item.screen 
                  ? 'bg-primary' 
                  : 'hover:bg-gray-100'
              }`}
            >
              <Text 
                className={`font-sora ${
                  route.name === item.screen 
                    ? 'text-neutral font-bold' 
                    : 'text-secondary'
                }`}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}