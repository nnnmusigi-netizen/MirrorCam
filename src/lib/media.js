import * as MediaLibrary from 'expo-media-library';
import { ALBUM_NAME } from '../theme';

/**
 * 갤러리 쓰기 권한을 확인하고, 없으면 한 번 요청한다.
 * 사용자가 "다시 묻지 않음"을 선택한 경우에는 요청하지 않고 false를 돌려준다.
 */
export async function ensureMediaPermission() {
  const current = await MediaLibrary.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await MediaLibrary.requestPermissionsAsync();
  return next.granted;
}

/**
 * 촬영 결과(캐시에 있는 임시 파일)를 갤러리에 영구 저장하고 MirrorCam 앨범으로 묶는다.
 * 앨범 정리는 부가 기능이라, 실패해도 저장 자체는 성공으로 본다.
 */
export async function saveToGallery(uri) {
  const granted = await ensureMediaPermission();
  if (!granted) return { ok: false, reason: 'permission' };

  try {
    const asset = await MediaLibrary.createAssetAsync(uri);
    try {
      const album = await MediaLibrary.getAlbumAsync(ALBUM_NAME);
      if (album) {
        await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
      } else {
        await MediaLibrary.createAlbumAsync(ALBUM_NAME, asset, false);
      }
    } catch {
      // 앨범 분류만 실패한 경우 - 사진은 이미 갤러리에 들어가 있다.
    }
    return { ok: true, asset };
  } catch {
    return { ok: false, reason: 'save' };
  }
}
