import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function PartidasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Partidas cercanas</Text>
      <Text style={styles.empty}>Próximamente — partidas abiertas cerca de ti</Text>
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
    marginBottom: 24,
  },
  empty: {
    color: Colors.textMuted,
    fontSize: 14,
  },
});
