import React from "react";
import { View } from "react-native";
import { Button, Text, Icon } from "react-native-elements";

export default function profile() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Icon name="user" type="font-awesome" color="#2089dc" size={40} />
      <Text h4>React Native Elements funcionando!</Text>
      <Button title="Testar" />
    </View>
  );
}
