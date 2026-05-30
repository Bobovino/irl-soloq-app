import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function CrearPartidaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>Formulario de crear partida — próximamente</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    color: Colors.textMuted,
    fontSize: 14,
  },
});
