import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useMicrophonePermissions } from 'expo-camera';
import ControlChip from '../components/ControlChip';
import GridOverlay from '../components/GridOverlay';
import ModeSwitch from '../components/ModeSwitch';
import ShutterRow from '../components/ShutterRow';
import Toast from '../components/Toast';
import ZoomBar from '../components/ZoomBar';
import usePinchZoom from '../hooks/usePinchZoom';
import useToast from '../hooks/useToast';
import { saveToGallery } from '../lib/media';
import { colors, layout } from '../theme';

const FLASH_CYCLE = { off: 'auto', auto: 'on', on: 'off' };
const FLASH_LABEL = { off: '⚡ 끔', auto: '⚡ 자동', on: '⚡ 켬' };
const TIMER_CYCLE = { 0: 3, 3: 10, 10: 0 };
const MAX_VIDEO_SECONDS = 600;

const formatDuration = (totalSeconds) => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
};

export default function CameraScreen({ active, lastPhotoUri, onPhotoCaptured, onOpenLast }) {
  const [facing, setFacing] = useState('front');
  const [mode, setMode] = useState('picture');
  const [flash, setFlash] = useState('off');
  const [torch, setTorch] = useState(false);
  const [mirror, setMirror] = useState(true);
  const [grid, setGrid] = useState(false);
  const [timer, setTimer] = useState(0);
  const [countdown, setCountdown] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [busy, setBusy] = useState(false);

  const cameraRef = useRef(null);
  const countdownRef = useRef(null);
  const elapsedRef = useRef(null);

  const { message, show } = useToast();
  const { zoom, zoomIn, zoomOut, reset: resetZoom, gestureHandlers } = usePinchZoom();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();

  const micGranted = !!micPermission?.granted;
  const mirrored = facing === 'front' && mirror;

  const clearCountdown = useCallback(() => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdown(null);
  }, []);

  const stopElapsedTicker = useCallback(() => {
    if (elapsedRef.current) {
      clearInterval(elapsedRef.current);
      elapsedRef.current = null;
    }
  }, []);

  useEffect(
    () => () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
      if (elapsedRef.current) clearInterval(elapsedRef.current);
    },
    []
  );

  const takePhoto = useCallback(async () => {
    if (!cameraRef.current || !isReady) {
      show('카메라를 준비하는 중이에요');
      return;
    }
    setBusy(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.9 });
      if (photo?.uri) onPhotoCaptured(photo.uri);
    } catch {
      show('사진 촬영에 실패했어요');
    } finally {
      setBusy(false);
    }
  }, [isReady, onPhotoCaptured, show]);

  const startRecording = useCallback(async () => {
    if (isRecording) return;
    if (!cameraRef.current || !isReady) {
      show('카메라를 준비하는 중이에요');
      return;
    }

    setIsRecording(true);
    setElapsed(0);
    elapsedRef.current = setInterval(() => setElapsed((value) => value + 1), 1000);

    try {
      const video = await cameraRef.current.recordAsync({ maxDuration: MAX_VIDEO_SECONDS });
      if (video?.uri) {
        const result = await saveToGallery(video.uri);
        if (result.ok) show('🎬 동영상 저장 완료');
        else if (result.reason === 'permission') show('갤러리 권한이 없어 저장하지 못했어요');
        else show('동영상 저장에 실패했어요');
      }
    } catch {
      show('녹화에 실패했어요');
    } finally {
      stopElapsedTicker();
      setIsRecording(false);
      setElapsed(0);
    }
  }, [isReady, isRecording, show, stopElapsedTicker]);

  const startCountdown = useCallback(
    (seconds, onDone) => {
      let remaining = seconds;
      setCountdown(remaining);
      countdownRef.current = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearCountdown();
          onDone();
        } else {
          setCountdown(remaining);
        }
      }, 1000);
    },
    [clearCountdown]
  );

  const handleShutterPress = useCallback(() => {
    if (countdown !== null) {
      clearCountdown();
      show('타이머를 취소했어요');
      return;
    }
    if (mode === 'video') {
      if (isRecording) {
        cameraRef.current?.stopRecording();
      } else if (timer > 0) {
        startCountdown(timer, startRecording);
      } else {
        startRecording();
      }
      return;
    }
    if (busy) return;
    if (timer > 0) startCountdown(timer, takePhoto);
    else takePhoto();
  }, [
    busy,
    clearCountdown,
    countdown,
    isRecording,
    mode,
    show,
    startCountdown,
    startRecording,
    takePhoto,
    timer,
  ]);

  const handleFlip = useCallback(() => {
    if (isRecording) return;
    clearCountdown();
    setFacing((previous) => (previous === 'front' ? 'back' : 'front'));
    setTorch(false);
    resetZoom();
  }, [clearCountdown, isRecording, resetZoom]);

  const handleModeChange = useCallback(
    async (next) => {
      if (isRecording) return;
      clearCountdown();
      setMode(next);
      if (next === 'video' && !micGranted && micPermission?.canAskAgain !== false) {
        const result = await requestMicPermission();
        if (!result.granted) show('마이크 권한이 없어 소리 없이 녹화됩니다');
      }
    },
    [clearCountdown, isRecording, micGranted, micPermission, requestMicPermission, show]
  );

  const handleTimerPress = useCallback(() => {
    const next = TIMER_CYCLE[timer];
    setTimer(next);
    show(next === 0 ? '타이머 끔' : `타이머 ${next}초`);
  }, [show, timer]);

  const handleFlashPress = useCallback(() => {
    if (mode === 'video') {
      const next = !torch;
      setTorch(next);
      show(next ? '손전등 켬' : '손전등 끔');
      return;
    }
    setFlash(FLASH_CYCLE[flash]);
  }, [flash, mode, show, torch]);

  const zoomPercent = Math.round(zoom * 100);

  return (
    <View style={styles.container}>
      <View style={styles.preview} {...gestureHandlers}>
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          facing={facing}
          mode={mode}
          flash={flash}
          enableTorch={torch}
          mirror={mirrored}
          zoom={zoom}
          mute={!micGranted}
          active={active}
          onCameraReady={() => setIsReady(true)}
          onMountError={() => show('카메라를 시작하지 못했어요')}
        />

        {grid && <GridOverlay />}

        <View style={styles.topBar}>
          <ControlChip
            label={mode === 'video' ? (torch ? '🔦 켬' : '🔦 끔') : FLASH_LABEL[flash]}
            active={mode === 'video' ? torch : flash !== 'off'}
            onPress={handleFlashPress}
          />
          <ControlChip
            label={timer === 0 ? '⏱ 끔' : `⏱ ${timer}초`}
            active={timer > 0}
            disabled={isRecording}
            onPress={handleTimerPress}
          />
          <ControlChip label="# 격자" active={grid} onPress={() => setGrid((value) => !value)} />
          {facing === 'front' && (
            <ControlChip label="🪞 거울" active={mirror} onPress={() => setMirror((value) => !value)} />
          )}
        </View>

        {isRecording && (
          <View style={styles.recordingPill}>
            <View style={styles.recordingDot} />
            <Text style={styles.recordingText}>{formatDuration(elapsed)}</Text>
          </View>
        )}

        {countdown !== null && (
          <View pointerEvents="none" style={styles.countdownWrap}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        )}

        {zoomPercent > 0 && (
          <View style={styles.zoomPill}>
            <Text style={styles.zoomPillText}>{`줌 ${zoomPercent}%`}</Text>
          </View>
        )}

        <Toast message={message} />
      </View>

      <View style={styles.controls}>
        <ModeSwitch mode={mode} onChange={handleModeChange} disabled={isRecording} />
        <ZoomBar zoom={zoom} onZoomIn={zoomIn} onZoomOut={zoomOut} />
        <ShutterRow
          mode={mode}
          isRecording={isRecording}
          isCountingDown={countdown !== null}
          busy={busy}
          lastThumbnail={lastPhotoUri}
          onShutterPress={handleShutterPress}
          onFlip={handleFlip}
          onOpenLast={onOpenLast}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  preview: { flex: 1, position: 'relative', overflow: 'hidden' },
  topBar: {
    position: 'absolute',
    top: layout.topInset,
    left: 12,
    right: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  recordingPill: {
    position: 'absolute',
    top: layout.topInset + 48,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.overlay,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
  },
  recordingDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.danger },
  recordingText: { color: colors.text, fontSize: 14, fontWeight: '700' },
  countdownWrap: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  countdownText: { color: colors.text, fontSize: 96, fontWeight: '800', textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 12 },
  zoomPill: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    backgroundColor: colors.chip,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
  },
  zoomPillText: { color: colors.text, fontSize: 13, fontWeight: '700' },
  controls: {
    backgroundColor: colors.panel,
    paddingTop: 14,
    paddingBottom: layout.bottomInset + 8,
    paddingHorizontal: 20,
  },
});
