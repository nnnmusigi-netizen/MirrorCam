import React, { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useCameraPermissions } from 'expo-camera';
import CameraScreen from './src/screens/CameraScreen';
import PermissionScreen from './src/screens/PermissionScreen';
import PreviewScreen from './src/screens/PreviewScreen';
import { colors } from './src/theme';

export default function App() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [preview, setPreview] = useState(null); // { uri, alreadySaved }
  const [lastPhotoUri, setLastPhotoUri] = useState(null);

  const handlePhotoCaptured = useCallback((uri) => {
    setPreview({ uri, alreadySaved: false });
  }, []);

  const handleOpenLast = useCallback(() => {
    if (lastPhotoUri) setPreview({ uri: lastPhotoUri, alreadySaved: true });
  }, [lastPhotoUri]);

  const handleSaved = useCallback((uri) => {
    setLastPhotoUri(uri);
    setPreview(null);
  }, []);

  // 권한 상태를 아직 읽어오는 중 - 검은 화면으로 잠깐 대기한다.
  if (!cameraPermission) return <View style={styles.container} />;

  if (!cameraPermission.granted) {
    return (
      <PermissionScreen blocked={!cameraPermission.canAskAgain} onRequest={requestCameraPermission} />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <CameraScreen
        active={preview === null}
        lastPhotoUri={lastPhotoUri}
        onPhotoCaptured={handlePhotoCaptured}
        onOpenLast={handleOpenLast}
      />
      {preview && (
        <PreviewScreen
          uri={preview.uri}
          alreadySaved={preview.alreadySaved}
          onClose={() => setPreview(null)}
          onSaved={handleSaved}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
});
