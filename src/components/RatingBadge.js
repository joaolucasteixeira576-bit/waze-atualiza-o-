import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function RatingBadge({ nota, cor, size = 10 }) {
  const notaArredondada = nota ? Math.round(nota) : 0;
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((i) => (
        <View
          key={i}
          style={[
            { width: size, height: size, borderRadius: size / 2 },
            i <= notaArredondada ? { backgroundColor: cor || colors.ratingGood } : { backgroundColor: colors.border },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 3 },
});
