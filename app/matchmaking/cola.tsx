import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Intensidad } from '@/types/matchmaking';

const INTENSIDAD_LABEL: Record<Intensidad, string> = {
  chill: '🛋️ Chill',
  casual: '🏃 Casual Sport',
  competitive: '🔥 Competitive',
};

export default function ColaScreen() {
  const { intensidad } = useLocalSearchParams<{ intensidad: Intensidad }>();

  function handleSalir() {
    router.back();
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary} style={styles.spinner} />

      <Text style={styles.label}>Buscando partida</Text>
      <Text style={styles.intensidad}>{INTENSIDAD_LABEL[intensidad] ?? intensidad}</Text>
      <Text style={styles.sub}>Estamos encontrando personas cerca de ti...</Text>

      <TouchableOpacity style={styles.salirBtn} onPress={handleSalir}>
        <Text style={styles.salirBtnText}>Salir de la cola</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  spinner: {
    marginBottom: 32,
  },
  label: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
  },
  intensidad: {
    fontSize: 18,
    color: Colors.primary,
    marginTop: 8,
    marginBottom: 16,
  },
  sub: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  salirBtn: {
    marginTop: 48,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
  },
  salirBtnText: {
    color: Colors.textMuted,
    fontSize: 15,
  },
});
