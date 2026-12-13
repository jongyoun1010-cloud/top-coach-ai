# Top Coach AI 자동 업데이트 설정 (Windows)

이 프로젝트는 Electron + `electron-updater`를 사용합니다. 앱은 시작할 때와 실행 중 6시간마다 GitHub Releases를 확인합니다. 새 버전이 있으면 다운로드 여부를 묻고, 다운로드가 끝나면 재시작하여 설치할 수 있습니다.

## 1. GitHub 저장소 만들기

1. GitHub에서 `top-coach-ai`라는 **Public** 저장소를 만듭니다. (Private 저장소를 쓸 경우 별도 인증 설정이 필요합니다.)
2. `package.json`의 `build.publish[0].owner`에서 `YOUR_GITHUB_USERNAME`을 실제 GitHub 사용자명으로 바꿉니다.
3. `repo` 값은 실제 저장소 이름과 일치시킵니다.
4. 프로젝트 폴더에서 터미널을 열고 다음을 실행합니다.

```bat
git init
git add .
git commit -m "Top Coach AI v0.2.0 with auto updater"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/top-coach-ai.git
git push -u origin main
```

`YOUR_GITHUB_USERNAME`은 위 명령에서도 실제 계정명으로 바꿔야 합니다.

## 2. 첫 배포

1. GitHub 계정의 Settings → Developer settings → Personal access tokens에서 Fine-grained token을 만듭니다.
2. 대상 저장소를 선택하고 **Contents: Read and write** 권한을 줍니다.
3. Windows에서 `publish-windows.bat`을 실행하고 토큰을 입력합니다.
4. 빌드와 업로드가 끝나면 GitHub 저장소의 Releases 탭에서 `v0.2.0` 릴리스와 설치 파일 및 `latest.yml`이 있는지 확인합니다.
5. 생성된 `release` 폴더의 Setup.exe로 앱을 설치합니다.

토큰을 소스 코드나 `package.json`에 적거나 Git에 커밋하지 마세요. 배포가 끝나면 토큰은 폐기하거나 권한을 회수하는 것이 안전합니다.

## 3. 다음 버전 배포

1. 코드를 수정합니다.
2. `package.json`의 `version`을 올립니다. 예: `0.2.0` → `0.2.1`.
3. 변경 사항을 GitHub에 push합니다.
4. `publish-windows.bat`을 다시 실행합니다.
5. 기존 설치 앱을 실행 중인 사용자는 다음 업데이트 확인 때 새 버전을 안내받습니다.

각 버전은 반드시 이전보다 높은 버전이어야 합니다. GitHub Release 태그는 electron-builder가 버전 번호에 맞춰 생성합니다.

## 참고 / 제한

- 자동 업데이트는 **설치된 패키지 앱**에서만 동작합니다. `npm run dev` 개발 모드에서는 확인하지 않습니다.
- 첫 버전은 자동 업데이트 기능이 포함된 Setup.exe로 설치해야 합니다. 기존 v0.1.0 설치본은 updater 코드가 없으므로, 한 번은 새 v0.2.0 Setup.exe를 직접 설치해야 합니다.
- Windows용 설치 파일은 Windows 환경에서 빌드하는 것을 권장합니다.
- 개인용 프로토타입의 업데이트 서버로 GitHub Releases를 사용합니다. 저장소를 삭제하거나 비공개로 바꾸면 업데이트 확인이 실패할 수 있습니다.
- 코드 서명 인증서가 없으면 Windows SmartScreen 경고가 표시될 수 있습니다.
- Riot API 키나 비밀값을 업데이트 패키지에 넣지 마세요.
