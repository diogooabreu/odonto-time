import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import ScreenContainer from '@/components/ScreenContainer';

import AppointmentCard from '@/components/AppointmentsCard';
import { history } from '@/mocks/history';

export default function HomeScreen() {
  const nextHistory = history[0]; 

  return (
    <ScreenContainer>
    <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Bem-vindo(a) de volta!</Text>

        {history.map((item) => (
        <AppointmentCard
            key={item.id}
            {...item}
        />
        ))}
    </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFE477',
    marginBottom: 16,
  },
});
