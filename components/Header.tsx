import React from 'react';
import { Appbar } from 'react-native-paper';

export default function Header() {
  return (
    <Appbar.Header
      style={{
        backgroundColor: '#FFF7ED',
        borderBottomColor: '#E5DFD3',
        borderBottomWidth: 1,
        elevation: 0,
      }}
    >
      <Appbar.Content
        title="Painel de Usuarios"
        subtitle="Gerencie e consulte sem sair daqui"
        titleStyle={{ color: '#0B2545', fontWeight: '800' }}
        subtitleStyle={{ color: '#64748B', fontSize: 13 }}
      />
    </Appbar.Header>
  );
}
