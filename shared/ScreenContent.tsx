import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native-paper';
import GradientButton from './GradientButton';

type ScreenContentProps = { title: string; onPress: () => void };

export default function ScreenContent({ title, onPress }: ScreenContentProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.screen}>
        <View style={styles.card}>
          <Text style={styles.kicker}>Fluxo principal</Text>
          <Text style={styles.text}>{title}</Text>
          <Text style={styles.subtext}>Tudo o que voce precisa continuar esta aqui.</Text>
          <GradientButton label="Abrir" onPress={onPress} colors={['#00B4D8', '#0096C7', '#023E8A']} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1ED',
  },
  screen: {
    flex: 1,
    backgroundColor: '#F5F1ED',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 24,
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#E5DFD3',
  },
  kicker: {
    color: '#6B7280',
    fontSize: 14,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  text: {
    color: '#0B2545',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtext: {
    color: '#4B5563',
    fontSize: 15,
    marginBottom: 18,
    lineHeight: 22,
  },
});
