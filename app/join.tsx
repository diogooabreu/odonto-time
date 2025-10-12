import { useState } from "react";
import { Text, View, StyleSheet } from "react-native";

import ScreenContainer from "@/components/ScreenContainer";
import Btn from "@/components/Btn";
import Input from "@/components/Input";
import AuthLink from "@/components/AuthLink";
import { useRouter } from "expo-router";

export default function joinScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    
    const fakeLogin = () => {
      router.replace("/(tabs)/home")
    }
  
    return (
        <ScreenContainer>
            <View style={styles.wrapper}>
                <Text style={styles.logo}>OdontoTime</Text>
                <Text style={styles.title}>Create Account</Text>

                <Input
                    placeholder="Name"
                    value={name}
                    onChangeText={setName}
                />
                <Input
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                />
                <Input
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Btn title="SignUp" onPress={fakeLogin}/>

                <AuthLink text="Already have an account? " linkText="Login" href="/" />


                <Text style={styles.help}>Need Help?</Text>
            </View>
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({
    wrapper: {
      flex: 1,
      justifyContent: "center",
      gap: 16,
    },
    logo: {
      fontSize: 36,
      color: "#FFE477",
      fontFamily: "serif",
      fontWeight: "bold",
      textAlign: "center",
    },
    title: {
      color: "#fff",
      fontSize: 18,
      textAlign: "center",
      marginBottom: 20,
    },
    linkWrapper: {
      flexDirection: "row",
      justifyContent: "center",
      marginTop: 16,
    },
    text: {
      color: "#fff",
    },
    link: {
      color: "#00C853",
      fontWeight: "bold",
    },
    help: {
      color: "#fff",
      textAlign: "center",
      marginTop: 40,
      fontWeight: "bold",
    },
  });