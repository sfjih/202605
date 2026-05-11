@echo off
chcp 65001 >nul
cd /d "%~dp0"

where py >nul 2>&1
if %errorlevel%==0 (
  echo 正在启动本地网站服务器…
  start "portfolio-server" cmd /k "cd /d %~dp0 & py -m http.server 8765"
  timeout /t 2 /nobreak >nul
  start "" "http://127.0.0.1:8765/"
  echo.
  echo 浏览器应已打开。若仍为空白，请手动刷新一次。
  echo 关闭标题为 portfolio-server 的窗口即可停止服务。
  echo.
  pause
  exit /b 0
)

where python >nul 2>&1
if %errorlevel%==0 (
  echo 正在启动本地网站服务器…
  start "portfolio-server" cmd /k "cd /d %~dp0 & python -m http.server 8765"
  timeout /t 2 /nobreak >nul
  start "" "http://127.0.0.1:8765/"
  echo.
  echo 浏览器应已打开。若仍为空白，请手动刷新一次。
  echo 关闭标题为 portfolio-server 的窗口即可停止服务。
  echo.
  pause
  exit /b 0
)

:nopython
echo 未检测到 Python（py / python 命令）。
echo 将尝试直接用默认浏览器打开 index.html …
echo 请确认本文件夹内存在 css 与 js 子文件夹，且不要用微信内置浏览器打开压缩包里的文件。
echo.
start "" "%~dp0index.html"
pause
