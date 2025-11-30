import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

const defaultColors = ['#FFD166', '#FF8C42', '#FF3C38'];

type GradientButtonProps = {
  label: string;
  onPress: () => void;
  colors?: string[];
};

export default function GradientButton({ label, onPress, colors = defaultColors }: GradientButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.button}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.buttonText}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
  },
  gradient: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: 'rgba(12, 32, 63, 0.15)',
  },
  buttonText: {
    color: '#0B2545',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
