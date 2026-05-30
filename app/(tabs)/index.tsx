import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Intensidad } from '@/types/matchmaking';

const NIVELES: { id: Intensidad; emoji: string; label: string; descripcion: string }[] = [
  { id: 'chill', emoji: '🛋️', label: 'Chill', descripcion: 'Sin esfuerzo físico. Mesa, charla, tranquilo.' },
  { id: 'casual', emoji: '🏃', label: 'Casual Sport', descripcion: 'Deporte para pasárselo bien, sin darlo todo.' },
  { id: 'competitive', emoji: '🔥', label: 'Competitive', descripcion: 'Quieres dar el máximo.' },
];

export default function JugarScreen() {
  function handleEntrarCola(intensidad: Intensidad) {
    router.push(`/matchmaking/cola?intensidad=${intensidad}`);
  }

  function handleCrearPartida() {
    router.push('/matchmaking/crear');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>¿Cómo estás hoy?</Text>
      <Text style={styles.sub}>Elige tu nivel de intensidad y buscamos actividad cercana</Text>

      <View style={styles.niveles}>
        {NIVELES.map((nivel) => (
          <TouchableOpacity
            key={nivel.id}
            style={styles.card}
            onPress={() => handleEntrarCola(nivel.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.emoji}>{nivel.emoji}</Text>
            <View>
              <Text style={styles.cardLabel}>{nivel.label}</Text>
              <Text style={styles.cardDesc}>{nivel.descripcion}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.crearBtn} onPress={handleCrearPartida}>
        <Text style={styles.crearBtnText}>+ Crear partida</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
    paddingTop: 64,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: 32,
    lineHeight: 20,
  },
  niveles: {
    gap: 12,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emoji: {
    fontSize: 36,
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  cardDesc: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
    maxWidth: 220,
  },
  crearBtn: {
    marginTop: 24,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  crearBtnText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
