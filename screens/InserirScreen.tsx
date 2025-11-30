import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput, Text } from 'react-native-paper';
import GradientButton from '../shared/GradientButton';
import { Conexao, inserirUsuario, createTable } from '../Conf/Banco';

export default function InserirScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleInserir = async () => {
    if (!nome || !email) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      const db = await Conexao();
      if (db) {
        await createTable(db);
        await inserirUsuario(db, nome, email);
        Alert.alert('Sucesso', `Usuario ${nome} guardado com sucesso.`);
        setNome('');
        setEmail('');
      }
    } catch (error) {
      console.error('Erro ao inserir usuario:', error);
      Alert.alert('Erro', 'Nao foi possivel inserir o usuario. Tente novamente.');
    }
  };

  const inputTheme = {
    colors: {
      text: '#0B2545',
      primary: '#FF8C42',
      placeholder: '#7A7A7A',
      background: '#FFFFFF',
    },
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    keyboardType: 'default' | 'email-address',
    id: string
  ) => (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      mode="outlined"
      keyboardType={keyboardType}
      style={[styles.input, focusedInput === id && styles.inputFocused]}
      onFocus={() => setFocusedInput(id)}
      onBlur={() => setFocusedInput(null)}
      theme={inputTheme}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.container}>
        <Text style={styles.kicker}>Area de cadastro</Text>
        <Text style={styles.title}>Registrar usuario</Text>
        <Text style={styles.subtitle}>Mantenha a base organizada adicionando cada contato essencial.</Text>

        <View style={styles.formCard}>
          {renderInput('Nome completo', nome, setNome, 'default', 'nome')}
          {renderInput('Email de contato', email, setEmail, 'email-address', 'email')}

          <View style={styles.buttonWrapper}>
            <GradientButton
              label="Salvar usuario"
              onPress={handleInserir}
              colors={['#00B4D8', '#0096C7', '#023E8A']}
            />
          </View>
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
  container: {
    flex: 1,
    backgroundColor: '#F5F1ED',
    padding: 24,
    justifyContent: 'center',
  },
  kicker: {
    color: '#6B7280',
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    color: '#0B2545',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    marginBottom: 20,
    lineHeight: 22,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#E5DFD3',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 14,
  },
  inputFocused: {
    borderColor: '#0096C7',
  },
  buttonWrapper: {
    marginTop: 10,
  },
});
