@echo off
chcp 65001 >nul
title ReservaTech - App
cd /d "%~dp0reservatech-app"
if not exist node_modules (
  echo Instalando as dependencias do app pela primeira vez...
  call npm install
)
echo.
echo Iniciando o app. Quando o menu aparecer, aperte a tecla w para abrir no navegador.
echo.
call npx expo start
pause
