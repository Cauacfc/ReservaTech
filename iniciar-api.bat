@echo off
chcp 65001 >nul
title ReservaTech - API (banco H2 em memoria)
cd /d "%~dp0reservatech-api"
echo Iniciando a API do ReservaTech com o banco H2 (sem MySQL)...
echo Deixe esta janela aberta. Para parar, aperte Ctrl + C.
echo.
call mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=h2
echo.
echo A API foi encerrada. Se apareceu algum erro acima, copie e envie.
pause
