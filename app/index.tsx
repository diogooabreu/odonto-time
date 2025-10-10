import { View, Text, StyleSheet} from 'react-native'
import { useState } from 'react'
import { Link } from 'expo-router';

import Btn from '@/components/Btn';
import Input from '@/components/Input';
import ScreenContainer from '@/components/ScreenContainer';

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

        <Btn title='LogIn' />
        
        <View style={styles.linkWrapper}>
          <Text style={styles.text}>Don't have an acount?</Text>
          <Link href="/join" style={styles.link}>
            SignUp
          </Link>
        </View>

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