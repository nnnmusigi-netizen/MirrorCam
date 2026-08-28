# MirrorCam (거울카메라)

Expo(React Native)로 만든 휴대폰 카메라 앱입니다. 전면 카메라를 거울처럼 보여 주는
"거울 모드"를 기본으로, 실제 카메라 앱에 필요한 기능들을 담았습니다.

## 기능

| 기능 | 설명 |
| --- | --- |
| 사진 / 동영상 | 하단 스위치로 모드 전환, 동영상은 최대 10분 녹화 |
| 거울 모드 | 전면 카메라에서 좌우 반전. 미리보기와 저장 결과가 동일 |
| 플래시 | 사진 모드에서 끔 / 자동 / 켬 순환 |
| 손전등 | 동영상 모드에서 토치 on/off |
| 줌 | 두 손가락 핀치, 또는 하단 −/+ 버튼 (0~1 범위, 배율 표시) |
| 타이머 | 끔 / 3초 / 10초, 카운트다운 중 셔터를 다시 누르면 취소 |
| 격자 | 삼분할 구도용 3×3 가이드 |
| 미리보기 | 촬영 직후 사진을 확인하고 저장 또는 다시 촬영 |
| 갤러리 저장 | `MirrorCam` 앨범으로 묶어서 저장, 마지막 사진은 썸네일로 다시 열람 |

동영상은 녹화가 끝나면 바로 저장되고, 사진은 미리보기에서 "갤러리에 저장"을 눌러야 저장됩니다.

## 실행 방법

```bash
npm install
npx expo start
```

터미널에 뜨는 QR 코드를 휴대폰의 **Expo Go** 앱(Android) 또는 카메라 앱(iOS)으로 찍으면
실기기에서 바로 실행됩니다. 카메라는 시뮬레이터/에뮬레이터에서 정상 동작하지 않으므로
실기기에서 확인하세요.

독립 실행형 앱(APK/IPA)으로 만들려면 EAS Build를 사용합니다.

```bash
npx eas build --platform android --profile preview
```

## 권한

- **카메라** — 필수. 없으면 권한 안내 화면이 표시됩니다.
- **마이크** — 선택. 동영상 모드로 처음 전환할 때 요청하며, 거부하면 무음으로 녹화됩니다.
- **갤러리(사진)** — 저장하는 시점에 요청합니다.

## 구조

```
App.js                       카메라 권한 게이트 + 미리보기 오버레이 전환
index.js                     Expo 진입점
src/theme.js                 색상 · 여백 · 앨범 이름
src/lib/media.js             갤러리 권한 확인과 앨범 저장
src/hooks/usePinchZoom.js    두 손가락 거리 → 0~1 줌 값
src/hooks/useToast.js        잠깐 떴다 사라지는 안내 문구
src/components/              ControlChip · GridOverlay · ModeSwitch · ShutterRow · Toast · ZoomBar
src/screens/                 CameraScreen · PreviewScreen · PermissionScreen
```

## 검사

```bash
npm run lint
```
