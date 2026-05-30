import { Stack } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function MatchmakingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="cola" options={{ title: 'Buscando partida...' }} />
      <Stack.Screen name="propuesta" options={{ title: 'Propuesta', presentation: 'modal' }} />
      <Stack.Screen name="crear" options={{ title: 'Crear partida' }} />
    </Stack>
  );
}
