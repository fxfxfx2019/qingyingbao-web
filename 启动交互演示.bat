@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 轻赢宝官网 - 交互演示

echo.
echo  ========================================
echo   轻赢宝官网 · 可交互演示
echo  ========================================
echo.
echo  正在启动服务，请稍候...
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo  [错误] 未检测到 Node.js，请先安装 Node.js
  pause
  exit /b 1
)

if not exist ".next" (
  echo  首次启动需要构建，约 1 分钟...
  call npm run build
  if errorlevel 1 (
    echo  构建失败
    pause
    exit /b 1
  )
)

start "" cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:3001"
echo  浏览器将自动打开：http://localhost:3001
echo.
echo  发给领导时：请保持本窗口不要关，并使用下方公网链接
echo  （若已开隧道，把链接发给领导即可点房态、按钮）
echo.
echo  本机预览地址：http://localhost:3001
echo  关闭本窗口即停止演示
echo.
npm run start -- -p 3001
