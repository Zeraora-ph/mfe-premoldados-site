import React from 'react';
import { View, Platform } from 'react-native';

// Wrapper para melhorar acessibilidade
export const AccessibilityWrapper = ({ 
  children, 
  role, 
  accessibilityLabel, 
  accessibilityHint,
  ...props 
}) => {
  const accessibilityProps = Platform.OS === 'web' ? {
    role,
    'aria-label': accessibilityLabel,
    'aria-describedby': accessibilityHint
  } : {
    accessibilityRole: role,
    accessibilityLabel,
    accessibilityHint
  };

  return (
    <View {...accessibilityProps} {...props}>
      {children}
    </View>
  );
};

// Hook para detectar preferência de movimento reduzido
export const useReducedMotion = () => {
  if (Platform.OS === 'web') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
};