@echo off
cd /d "%~dp0\.."
echo [1/2] 패키지 설치 중...
call npm.cmd install
if errorlevel 1 goto error

echo.
echo [2/2] 테스트 실행 중...
call npm.cmd test
if errorlevel 1 goto error

echo.
echo 완료! 개발 서버 실행: npm run dev
goto end

:error
echo.
echo 오류 발생. 위 메시지를 확인하세요.
pause
exit /b 1

:end
