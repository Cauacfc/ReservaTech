import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';

// Logo do ReservaTech: ícone de garfo e faca (azul claro) + nome "ReservaTech" (azul escuro).
// light: usa o nome em branco, para telas de fundo escuro (como a etapa 3 do cadastro).
export default function Logo({ size = 28, light = false }) {   // size padrão: 28px
  const iconSize = size;
  const fontSize = size * 1.15;                                 // Texto 15% maior que o ícone

  return (
    <View style={styles.wrapper}>
      <MaterialCommunityIcons name="silverware-fork-knife" size={iconSize} color={colors.accent} />
      <Text style={[styles.text, { fontSize }, light && styles.textLight]}>ReservaTech</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  text: { color: colors.primary, fontWeight: '700', letterSpacing: 0.3 },
  textLight: { color: colors.white },
});
