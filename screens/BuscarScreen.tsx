// screens/BuscarScreen.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, Text, TouchableOpacity, Modal, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Button, TextInput } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import GradientButton from '../shared/GradientButton';
import { Conexao, selectUsuario, selectUsuarioId, deleteUsuario, updateUsuario, createTable } from '../Conf/Banco';

export default function BuscarScreen() {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editNome, setEditNome] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      const db = await Conexao();
      if (db) {
        await createTable(db);
        const result = await selectUsuario(db);
        setUsers(result || []);
      }
    } catch (error) {
      console.error('Erro ao carregar usuarios:', error);
      Alert.alert('Erro', 'Nao foi possivel carregar os usuarios');
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadUsers();
    }, [loadUsers])
  );

  const handleSelectUser = (user: any) => setSelectedUser(user);
  const handleCloseModal = () => setSelectedUser(null);

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setEditNome(user.NOME_US);
    setEditEmail(user.EMAIL_US);
    setSelectedUser(null);
  };

  const handleSaveEdit = async () => {
    if (!editNome.trim() || !editEmail.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      const db = await Conexao();
      if (db) {
        await updateUsuario(db, editingUser.ID_US, editNome.trim(), editEmail.trim());
        Alert.alert('Pronto', 'Usuario atualizado e pronto para uso.');
        setEditingUser(null);
        loadUsers();
      }
    } catch (error) {
      console.error('Erro ao atualizar usuario:', error);
      Alert.alert('Erro', 'Nao foi possivel atualizar o usuario');
    }
  };

  const handleDeleteUser = (user: any) => {
    Alert.alert(
      'Confirmar exclusao',
      `Remover ${user.NOME_US} da base?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const db = await Conexao();
              if (db) {
                await deleteUsuario(db, user.ID_US);
                Alert.alert('Sucesso', 'Usuario removido.');
                setSelectedUser(null);
                loadUsers();
              }
            } catch (error) {
              console.error('Erro ao excluir usuario:', error);
              Alert.alert('Erro', 'Nao foi possivel excluir o usuario');
            }
          },
        },
      ]
    );
  };

  const inputTheme = {
    colors: {
      text: '#0B2545',
      primary: '#FF8C42',
      placeholder: '#7A7A7A',
      background: '#FFFFFF',
    },
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.container}>
        <Text style={styles.kicker}>Base ativa</Text>
        <Text style={styles.title}>Explorar usuarios</Text>
        <Text style={styles.subtitle}>Consulte, refine ou apague os registros sem sair daqui.</Text>

        {loading ? (
          <Text style={styles.loadingText}>Sincronizando registros...</Text>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => item.ID_US.toString()}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handleSelectUser(item)}>
                <Card style={styles.card}>
                  <Card.Content>
                    <Text style={styles.userName}>{item.NOME_US}</Text>
                    <Text style={styles.userEmail}>{item.EMAIL_US}</Text>
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>Nenhum usuario por aqui. Adicione o primeiro.</Text>}
          />
        )}

        <Modal visible={!!selectedUser} animationType="slide" transparent>
          <View style={styles.modalBackground}>
            <Card style={styles.modalCard}>
              {selectedUser && (
                <View>
                  <Text style={styles.modalKicker}>Registro selecionado</Text>
                  <Text style={styles.modalUserName}>{selectedUser.NOME_US}</Text>
                  <Text style={styles.modalUserEmail}>{selectedUser.EMAIL_US}</Text>

                  <View style={styles.actionButtons}>
                    <View style={styles.buttonWrapper}>
                      <GradientButton
                        label="Editar dados"
                        onPress={() => handleEditUser(selectedUser)}
                        colors={['#00B4D8', '#0096C7', '#023E8A']}
                      />
                    </View>
                    <View style={styles.buttonWrapper}>
                      <GradientButton
                        label="Excluir"
                        onPress={() => handleDeleteUser(selectedUser)}
                        colors={['#FF8C42', '#FF6B35', '#FF3C38']}
                      />
                    </View>
                  </View>

                  <Button onPress={handleCloseModal} style={styles.closeButton} textColor="#0B2545">
                    Fechar
                  </Button>
                </View>
              )}
            </Card>
          </View>
        </Modal>

        <Modal visible={!!editingUser} animationType="slide" transparent>
          <View style={styles.modalBackground}>
            <Card style={styles.modalCard}>
              <Text style={styles.modalKicker}>Atualizar usuario</Text>
              <Text style={styles.modalTitle}>Ajuste rapido</Text>

              <TextInput
                label="Nome"
                value={editNome}
                onChangeText={setEditNome}
                mode="outlined"
                style={styles.input}
                theme={inputTheme}
              />

              <TextInput
                label="Email"
                value={editEmail}
                onChangeText={setEditEmail}
                mode="outlined"
                keyboardType="email-address"
                style={styles.input}
                theme={inputTheme}
              />

              <View style={styles.actionButtons}>
                <View style={styles.buttonWrapper}>
                  <GradientButton
                    label="Cancelar"
                    onPress={() => setEditingUser(null)}
                    colors={['#E5E7EB', '#D1D5DB', '#9CA3AF']}
                  />
                </View>
                <View style={styles.buttonWrapper}>
                  <GradientButton
                    label="Salvar"
                    onPress={handleSaveEdit}
                    colors={['#00B4D8', '#0096C7', '#023E8A']}
                  />
                </View>
              </View>
            </Card>
          </View>
        </Modal>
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
    padding: 20,
    paddingBottom: 28,
  },
  kicker: {
    color: '#6B7280',
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginTop: 10,
  },
  title: {
    color: '#0B2545',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 4,
  },
  subtitle: {
    color: '#4B5563',
    fontSize: 15,
    marginTop: 6,
    marginBottom: 16,
    lineHeight: 22,
  },
  loadingText: {
    color: '#0B2545',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5DFD3',
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  userName: {
    color: '#0B2545',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  userEmail: {
    color: '#4B5563',
    fontSize: 14,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(10, 20, 40, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E5DFD3',
    shadowColor: '#1F2937',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
    maxHeight: '85%',
  },
  modalKicker: {
    color: '#6B7280',
    fontSize: 13,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  modalTitle: {
    color: '#0B2545',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
  },
  modalUserName: {
    color: '#0B2545',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  modalUserEmail: {
    color: '#4B5563',
    fontSize: 15,
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  closeButton: {
    marginTop: 10,
  },
});
