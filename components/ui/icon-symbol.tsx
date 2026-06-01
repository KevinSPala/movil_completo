import React from 'react';
import { Text } from 'react-native';

export interface IconSymbolProps {
  name: string;
  size?: number;
  color?: string;
}

export function IconSymbol({
  name,
  size = 24,
  color = '#000',
}: IconSymbolProps) {
  return (
    <Text style={{ fontSize: size, color }}>
      ●
    </Text>
  );
}