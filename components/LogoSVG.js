import React from 'react';
import { View } from 'react-native';
import { motion } from 'framer-motion';

const MotionView = motion(View);

// Componente de logo SVG-like usando Views
export default function LogoSVG({ size = 40 }) {
  return (
    <MotionView 
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
      style={{ width: size, height: size }}
      className="relative"
    >
      {/* Cubo principal */}
      <View 
        className="absolute inset-0 bg-primary rounded-lg shadow-lg"
        style={{ transform: [{ rotate: '12deg' }] }}
      />
      
      {/* Faixa branca diagonal */}
      <View 
        className="absolute bg-neutral rounded-sm"
        style={{
          width: size * 0.8,
          height: size * 0.15,
          top: size * 0.25,
          left: size * 0.1,
          transform: [{ rotate: '12deg' }]
        }}
      />
      
      {/* Faixa branca horizontal */}
      <View 
        className="absolute bg-neutral rounded-sm"
        style={{
          width: size * 0.6,
          height: size * 0.15,
          top: size * 0.6,
          left: size * 0.2,
          transform: [{ rotate: '12deg' }]
        }}
      />
      
      {/* Destaque azul interno */}
      <View 
        className="absolute bg-primary rounded-sm"
        style={{
          width: size * 0.3,
          height: size * 0.3,
          top: size * 0.35,
          left: size * 0.35,
          transform: [{ rotate: '12deg' }]
        }}
      />
    </MotionView>
  );
}