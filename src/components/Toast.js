import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <View pointerEvents="none" style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: '46%',
    alignSelf: 'center',
    backgroundColor: colors.overlay,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  text: { color: colors.text, fontSize: 16, fontWeight: '600' },
});
