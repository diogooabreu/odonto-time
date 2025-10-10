import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import ScreenContainer from '@/components/ScreenContainer';

import AppointmentCard from '@/components/AppointmentsCard';
import { appointments } from '@/mocks/appointments';

export default function HomeScreen() {
  const nextAppointment = appointments[0]; 

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Bem-vindo(a) de volta!</Text>
        <AppointmentCard {...nextAppointment} />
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