import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

export default function ZoomBar({ zoom, onZoomIn, onZoomOut }) {
  const percent = Math.round(zoom * 100);

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.button}
        onPress={onZoomOut}
        disabled={zoom <= 0}
        accessibilityRole="button"
        accessibilityLabel="줌 아웃"
      >
        <Text style={[styles.buttonText, zoom <= 0 && styles.buttonTextDisabled]}>−</Text>
      </TouchableOpacity>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onZoomIn}
        disabled={zoom >= 1}
        accessibilityRole="button"
        accessibilityLabel="줌 인"
      >
        <Text style={[styles.buttonText, zoom >= 1 && styles.buttonTextDisabled]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 },
  button: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.panelSoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: { color: colors.text, fontSize: 20, fontWeight: 'bold' },
  buttonTextDisabled: { color: colors.textMuted },
  track: {
    flex: 1,
    height: 5,
    backgroundColor: colors.panelSoft,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.accent, borderRadius: 3 },
});
