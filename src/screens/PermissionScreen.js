import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../theme';

export default function PermissionScreen({ blocked, onRequest }) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.icon}>📷</Text>
      <Text style={styles.title}>카메라 권한이 필요해요</Text>
      <Text style={styles.body}>
        {blocked
          ? '권한이 거부된 상태입니다. 설정 > 앱 > MirrorCam에서 카메라 권한을 켜 주세요.'
          : '사진과 동영상을 촬영하려면 카메라 접근 권한이 필요합니다.'}
      </Text>
      {!blocked && (
        <TouchableOpacity style={styles.button} onPress={onRequest} accessibilityRole="button">
          <Text style={styles.buttonText}>권한 허용하기</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.panel,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  icon: { fontSize: 56, marginBottom: 18 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 22, color: colors.textMuted, textAlign: 'center', marginBottom: 30 },
  button: {
    backgroundColor: colors.accent,
    paddingHorizontal: 38,
    paddingVertical: 14,
    borderRadius: 28,
  },
  buttonText: { color: colors.text, fontSize: 17, fontWeight: '600' },
});
