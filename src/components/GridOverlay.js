import React from 'react';
import { StyleSheet, View } from 'react-native';

/** 삼분할 구도용 3x3 격자. */
export default function GridOverlay() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[styles.line, styles.horizontal, { top: '33.33%' }]} />
      <View style={[styles.line, styles.horizontal, { top: '66.66%' }]} />
      <View style={[styles.line, styles.vertical, { left: '33.33%' }]} />
      <View style={[styles.line, styles.vertical, { left: '66.66%' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  line: { position: 'absolute', backgroundColor: 'rgba(255,255,255,0.35)' },
  horizontal: { left: 0, right: 0, height: StyleSheet.hairlineWidth },
  vertical: { top: 0, bottom: 0, width: StyleSheet.hairlineWidth },
});
