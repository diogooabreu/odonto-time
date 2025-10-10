import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

type Appointment = {
  date: string;
  dentist: string;
  procedure: string;
  price: string;
};

export default function AppointmentCard({ date, dentist, procedure, price }: Appointment) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Próxima consulta</Text>
      <Text style={styles.item}>🗓 {date}</Text>
      <Text style={styles.item}>👨‍⚕️ {dentist}</Text>
      <Text style={styles.item}>💉 {procedure}</Text>
      <Text style={styles.item}>💰 {price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f324a',
    marginBottom: 8,
  },
  item: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
});
