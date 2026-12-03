@echo off
chcp 65001 >nul
title ReservaTech - API (MySQL)
cd /d "%~dp0reservatech-api"
echo Iniciando a API do ReservaTech com o MySQL (usuario root, localhost:3306)...
set /p DB_PASSWORD=Senha do MySQL (aperte Enter se estiver em branco): 
echo.
echo Deixe esta janela aberta. Para parar, aperte Ctrl + C.
echo.
call mvnw.cmd spring-boot:run
echo.
echo A API foi encerrada. Se apareceu algum erro acima, copie e envie.
pause
