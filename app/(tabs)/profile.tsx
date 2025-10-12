import React from 'react';
import { View, ScrollView, StyleSheet, Image } from 'react-native';
import { Text, Card, Button, Icon, Avatar, Divider } from '@rneui/themed';
import ScreenContainer from '@/components/ScreenContainer';

export default function PerfilScreen() {
  const user = {
    name: "Otávio Avio",
    email: "otavio@email.com",
    avatarUrl: "https://cosbreaks.wordpress.com/wp-content/uploads/2014/06/vlcsnap-2014-06-01-12h42m01s166.png",
  };

  const handleEditProfile = () => {
    console.log("Aqui redicirecionará para edição de perfil!")
  }
  const handleLogout = () => {
    console.log("Aqui o usuário poderá 'deslogar'!")
  }

  return (
    <ScreenContainer>
      <Card containerStyle={styles.card}>
        <View style={styles.header}>
          <Avatar
            rounded
            size="xlarge"
            source={{ uri: user.avatarUrl }}
          />
          <Text h3 style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <Divider style={styles.divider} />

        <Button
          icon={<Icon name="edit" type="font-awesome" color="white" />}
          title=" Editar Perfil"
          buttonStyle={styles.button}
          onPress={handleEditProfile}
        />
        <Button
          icon={<Icon name="sign-out" type="font-awesome" color="white" />}
          title=" Sair"
          buttonStyle={[styles.button, { backgroundColor: "#B32609" }]}
          onPress={handleLogout}
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
  },
  card: {
    borderRadius: 10,
    paddingVertical: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  name: {
    marginTop: 10,
  },
  email: {
    color: "gray",
    marginBottom: 10,
  },
  divider: {
    marginVertical: 10,
    backgroundColor: "#ccc",
  },
  button: {
    marginVertical: 5,
    backgroundColor: "#1041CC",
    borderRadius: 10,
  },
});