@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ==========================================
echo   Top Coach AI - GitHub Release Publisher
echo ==========================================
echo.
echo 먼저 package.json의 YOUR_GITHUB_USERNAME을
 echo 실제 GitHub 계정명으로 바꾸고 GitHub 저장소를 만드세요.
echo.
set /p GH_TOKEN=GitHub Personal Access Token (Contents: Read and write):
if "%GH_TOKEN%"=="" (
  echo 토큰이 입력되지 않았습니다.
  pause
  exit /b 1
)

set GH_TOKEN=%GH_TOKEN%
echo.
echo 의존성 설치 및 Windows 설치 파일 생성 후 GitHub Release에 업로드합니다.
call npm install
if errorlevel 1 goto failed
call npm run publish:win
if errorlevel 1 goto failed

echo.
echo 업로드가 완료되었습니다. GitHub Releases에서 설치 파일을 확인하세요.
pause
exit /b 0

:failed
echo.
echo 작업에 실패했습니다. 위 오류 메시지를 확인하세요.
pause
exit /b 1
