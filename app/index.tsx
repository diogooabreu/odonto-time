import { View, Text, StyleSheet} from 'react-native'
import { useState } from 'react'
import { useRouter } from 'expo-router';

import Btn from '@/components/Btn';
import Input from '@/components/Input';
import ScreenContainer from '@/components/ScreenContainer';
import AuthLink from '@/components/AuthLink';

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const redirectHome = () => {
    router.replace("/(tabs)/home");
  }

  return (
    <ScreenContainer>
      <View style={styles.wrapper}>
        <Text style={styles.title}>OdontoTime</Text>

        <Input
          placeholder='email'
          value={email}
          onChangeText={setEmail}
        />
        <Input
          placeholder='Password'
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Btn title='LogIn' onPress={redirectHome} />
        
        <AuthLink text="Don't have an account? " linkText="Sign Up" href="/join" />

        <Text style={styles.help}>Need Help?</Text>

      </View>
   </ScreenContainer>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    justifyContent: "center",
    color: "#FFE477",
    fontFamily: "serif",
    fontWeight: "bold",
    fontSize: 36,
    textAlign: 'center',
  },
  linkWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  text: {
    color: '#fff',
  },
  link: {
    color: '#00C853',
    fontWeight: 'bold',
  },
  help: {
    color: "#fff",
    textAlign: 'center',
    marginTop: 40,
    fontWeight: 'bold'
  }
});