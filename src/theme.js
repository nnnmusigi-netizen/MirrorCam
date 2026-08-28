import { Platform } from 'react-native';

export const colors = {
  bg: '#000000',
  panel: '#12121f',
  panelSoft: 'rgba(255,255,255,0.12)',
  accent: '#4a6cf7',
  accentSoft: 'rgba(74,108,247,0.30)',
  danger: '#f2453d',
  text: '#ffffff',
  textMuted: '#9a9ab0',
  chip: 'rgba(0,0,0,0.45)',
  chipActive: 'rgba(74,108,247,0.85)',
  overlay: 'rgba(0,0,0,0.72)',
};

export const layout = {
  topInset: Platform.OS === 'ios' ? 58 : 34,
  bottomInset: Platform.OS === 'ios' ? 34 : 20,
};

export const ALBUM_NAME = 'MirrorCam';
