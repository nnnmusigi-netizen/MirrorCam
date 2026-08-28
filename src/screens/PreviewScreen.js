import React, { useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Toast from '../components/Toast';
import useToast from '../hooks/useToast';
import { saveToGallery } from '../lib/media';
import { colors, layout } from '../theme';

export default function PreviewScreen({ uri, alreadySaved, onClose, onSaved }) {
  const [saving, setSaving] = useState(false);
  const { message, show } = useToast();

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    const result = await saveToGallery(uri);
    setSaving(false);

    if (result.ok) {
      onSaved(uri);
      return;
    }
    show(
      result.reason === 'permission'
        ? '갤러리 권한이 필요해요. 설정에서 허용해 주세요.'
        : '저장에 실패했어요. 다시 시도해 주세요.'
    );
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={styles.image} resizeMode="contain" />

      <View style={styles.actions}>
        <TouchableOpacity style={styles.secondary} onPress={onClose} accessibilityRole="button">
          <Text style={styles.secondaryText}>{alreadySaved ? '닫기' : '다시 촬영'}</Text>
        </TouchableOpacity>

        {!alreadySaved && (
          <TouchableOpacity
            style={[styles.primary, saving && styles.primaryBusy]}
            onPress={handleSave}
            disabled={saving}
            accessibilityRole="button"
          >
            {saving ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <Text style={styles.primaryText}>갤러리에 저장</Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      <Toast message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.bg },
  image: { flex: 1, width: '100%' },
  actions: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.panel,
    paddingTop: 16,
    paddingBottom: layout.bottomInset + 12,
    paddingHorizontal: 20,
  },
  secondary: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 26,
    backgroundColor: colors.panelSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  primary: {
    flex: 2,
    paddingVertical: 15,
    borderRadius: 26,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBusy: { opacity: 0.7 },
  primaryText: { color: colors.text, fontSize: 16, fontWeight: '700' },
});
