@echo off
chcp 65001 >nul
cd /d "%~dp0.."

echo [1/3] 기존 dev 서버 종료 (포트 3000~3007)...
for %%P in (3000 3001 3002 3003 3004 3005 3006 3007) do (
  for /f "tokens=5" %%A in ('netstat -ano ^| findstr /R /C:":%%P .*LISTENING"') do (
    if not "%%A"=="0" taskkill /F /PID %%A >nul 2>&1
  )
)

echo [2/3] .next 캐시 삭제...
if exist ".next" rmdir /s /q ".next"

echo [3/3] dev 서버 시작...
echo.
echo ========================================
echo   http://localhost:3000  ^(이 주소만 사용^)
echo ========================================
echo.
npm.cmd run dev -- -p 3000
