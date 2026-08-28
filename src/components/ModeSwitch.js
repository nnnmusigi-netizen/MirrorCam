import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

const MODES = [
  { key: 'picture', label: '사진' },
  { key: 'video', label: '동영상' },
];

export default function ModeSwitch({ mode, onChange, disabled = false }) {
  return (
    <View style={[styles.container, disabled && styles.disabled]}>
      {MODES.map(({ key, label }) => {
        const active = mode === key;
        return (
          <TouchableOpacity
            key={key}
            style={[styles.tab, active && styles.tabActive]}
            onPress={() => onChange(key)}
            disabled={disabled || active}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: colors.panelSoft,
    borderRadius: 20,
    padding: 3,
    marginBottom: 16,
  },
  disabled: { opacity: 0.4 },
  tab: { paddingHorizontal: 20, paddingVertical: 6, borderRadius: 17 },
  tabActive: { backgroundColor: colors.accent },
  label: { color: colors.textMuted, fontSize: 14, fontWeight: '600' },
  labelActive: { color: colors.text },
});
