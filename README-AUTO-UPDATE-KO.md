# Top Coach AI 자동 업데이트 설정 (Windows)

Top Coach AI는 Electron의 `electron-updater`와 GitHub Releases를 사용합니다.

## 사용자에게 제공되는 업데이트 흐름

- 설치형 앱은 실행 후 약 4초 뒤 업데이트를 확인합니다.
- 앱이 켜져 있는 동안에도 6시간마다 업데이트를 확인합니다.
- 새 버전이 있으면 다운로드 여부를 묻습니다.
- 다운로드가 완료되면 지금 재시작하거나 나중에 종료할 때 설치할 수 있습니다.
- 개발 모드(`npm run dev`)에서는 자동 업데이트를 확인하지 않습니다.

## 최초 설치 (한 번만 수동 설치)

자동 업데이트 코드가 없는 기존 설치본은 스스로 업데이트할 수 없습니다. 따라서 기존 사용자는 자동 업데이트 기능이 포함된 첫 설치 파일을 한 번 직접 설치해야 합니다.

1. GitHub 저장소의 Releases 페이지에서 최신 Windows Setup.exe를 받습니다.
2. 설치 프로그램을 실행해 Top Coach AI를 설치합니다.
3. 이후 배포되는 버전부터 앱 내 업데이트 확인을 이용할 수 있습니다.

Releases: https://github.com/jongyoun1010-cloud/top-coach-ai/releases

## 새 버전 배포 방법 (개발자)

1. 변경 사항을 `main` 브랜치에 반영합니다.
2. `package.json`의 `version`을 이전 버전보다 높입니다. 예: `0.3.0` → `0.3.1`.
3. 해당 버전과 일치하는 Git 태그를 생성하고 push합니다.

```bash
git tag v0.3.1
git push origin v0.3.1
```

4. GitHub Actions의 **Publish Windows release** workflow가 Windows runner에서 앱을 빌드하고 GitHub Release에 게시합니다.
5. Release에 설치 파일과 `latest.yml`이 게시되었는지 확인합니다.

태그의 버전과 `package.json`의 버전은 반드시 일치시켜야 합니다. 같은 버전 태그를 재사용하지 말고 매 배포마다 버전을 올리세요.

## 저장소 및 보안 설정

- 저장소는 현재 설정된 GitHub Releases 업데이트 경로에서 공개적으로 접근 가능해야 합니다.
- `Publish Windows release` workflow에는 `contents: write` 권한이 설정되어 있으며, GitHub Actions의 기본 `GITHUB_TOKEN`으로 Release를 게시합니다.
- 별도의 Personal Access Token을 소스 코드, 환경 파일, `package.json`에 저장하지 마세요.
- Riot API 키 등 비밀값을 앱 패키지나 저장소에 포함하지 마세요.

## 제한 및 주의사항

- 자동 업데이트는 Windows 설치형 패키지에서만 동작합니다. 개발 모드에서는 동작하지 않습니다.
- 기존 설치본에 updater 코드가 없다면 최초 1회는 새 Setup.exe를 직접 설치해야 합니다.
- Windows 설치 파일은 GitHub Actions의 Windows runner에서 빌드됩니다.
- 코드 서명 인증서가 없으면 Windows SmartScreen 경고가 표시될 수 있습니다.
- 업데이트 확인은 앱 실행 시 및 실행 중 6시간 간격으로 수행됩니다.
