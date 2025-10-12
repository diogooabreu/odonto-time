import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: '#40587C' },
        headerTintColor: '#fff',
        headerTitleAlign: 'left',
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Login',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="join"
        options={{
          title: 'Wellcome',
        }}
      />
      <Stack.Screen
        name="home/index"
        options={{
          title: 'Início',
        }}
      />
    </Stack>
  );
}
