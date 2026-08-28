import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '../theme';

/** 상단 컨트롤 바에 쓰이는 작은 토글 버튼. */
export default function ControlChip({ label, active = false, disabled = false, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.chipActive, disabled && styles.chipDisabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ selected: active, disabled }}
      accessibilityLabel={label}
    >
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.chip,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 18,
  },
  chipActive: { backgroundColor: colors.chipActive },
  chipDisabled: { opacity: 0.35 },
  label: { color: colors.text, fontSize: 13, fontWeight: '600' },
});
