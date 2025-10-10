import { Tabs } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: "white",
                headerShown: false,
                tabBarInactiveTintColor: 'white', 
                tabBarStyle: {
                    backgroundColor: '#2f324a',
                    borderTopWidth: 0,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontWeight: 'bold',
                    fontSize: 12,
                },
            }}
        >
        <Tabs.Screen
            name="home"
            options={{
                title: 'Início',
                tabBarIcon: ({ color, size }) => (
                <Ionicons name="home-outline" color={color} size={size} />
                ),
            }}
        />
        <Tabs.Screen
            name="schedule"
            options={{
                title: 'Agendar',
                tabBarIcon: ({ color, size }) => (
                <Ionicons name="calendar-outline" color={color} size={size} />
            ),
            }}
        />
        <Tabs.Screen
            name="history"
            options={{
                title: 'Histórico',
                tabBarIcon: ({ color, size }) => (
                <Ionicons name="time-outline" color={color} size={size} />
            ),
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
                title: 'Perfil',
                tabBarIcon: ({ color, size }) => (
                <Ionicons name="person-outline" color={color} size={size} />
            ),
            }}
        />
        </Tabs>
    );
}