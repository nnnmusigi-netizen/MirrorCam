import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

/** 마지막 촬영 썸네일 · 셔터 · 카메라 전환. */
export default function ShutterRow({
  mode,
  isRecording,
  isCountingDown,
  busy,
  lastThumbnail,
  onShutterPress,
  onFlip,
  onOpenLast,
}) {
  const videoMode = mode === 'video';

  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.slot}
        onPress={onOpenLast}
        disabled={!lastThumbnail}
        accessibilityRole="button"
        accessibilityLabel="마지막 사진 보기"
      >
        {lastThumbnail ? (
          <Image source={{ uri: lastThumbnail }} style={styles.thumbnail} />
        ) : (
          <View style={styles.thumbnailEmpty} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.shutter, videoMode && styles.shutterVideo]}
        onPress={onShutterPress}
        disabled={busy}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={
          isCountingDown ? '타이머 취소' : videoMode ? (isRecording ? '녹화 중지' : '녹화 시작') : '촬영'
        }
      >
        <View
          style={[
            styles.shutterInner,
            videoMode && styles.shutterInnerVideo,
            isRecording && styles.shutterInnerRecording,
            busy && styles.shutterInnerBusy,
          ]}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.slot}
        onPress={onFlip}
        disabled={isRecording}
        accessibilityRole="button"
        accessibilityLabel="전면/후면 전환"
      >
        <Text style={[styles.flipIcon, isRecording && styles.flipIconDisabled]}>🔄</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  slot: { width: 62, height: 62, justifyContent: 'center', alignItems: 'center' },
  thumbnail: { width: 50, height: 50, borderRadius: 10, borderWidth: 1.5, borderColor: colors.panelSoft },
  thumbnailEmpty: {
    width: 50,
    height: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.panelSoft,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  flipIcon: { fontSize: 28 },
  flipIconDisabled: { opacity: 0.3 },
  shutter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: colors.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterVideo: { borderColor: colors.danger },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.text },
  shutterInnerVideo: { backgroundColor: colors.danger },
  shutterInnerRecording: { width: 30, height: 30, borderRadius: 6 },
  shutterInnerBusy: { opacity: 0.5 },
});
