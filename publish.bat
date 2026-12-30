@echo off
rem Creates the public GitHub repo (first run) and publishes the site to GitHub Pages.
rem Run it again after any change to update the site. Pure ASCII on purpose.
setlocal
cd /d "%~dp0"
set NAME=PoE2-Tracker

where git >nul 2>nul
if errorlevel 1 ( echo Git not found. Install it: winget install Git.Git & goto fail )
where gh >nul 2>nul
if errorlevel 1 ( echo GitHub CLI not found. Install it: winget install GitHub.cli  then: gh auth login & goto fail )
gh auth status >nul 2>nul
if errorlevel 1 ( echo You are not signed in. Run: gh auth login & goto fail )

set LOGIN=
set UIDN=
for /f "delims=" %%a in ('gh api user --jq .login') do set LOGIN=%%a
for /f "delims=" %%a in ('gh api user --jq .id') do set UIDN=%%a
if "%LOGIN%"=="" ( echo GitHub did not answer. Check the internet. & goto fail )
echo Account: %LOGIN%   Repo: %LOGIN%/%NAME%

echo [1/3] Saving files...
if not exist ".git" git init -q -b main
if errorlevel 1 goto fail
git config user.name "%LOGIN%"
git config user.email "%UIDN%+%LOGIN%@users.noreply.github.com"
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -q -m "Update site"
if errorlevel 1 goto fail

echo [2/3] Uploading to GitHub...
git remote get-url origin >nul 2>nul
if errorlevel 1 (
    gh repo view "%LOGIN%/%NAME%" >nul 2>nul
    if errorlevel 1 (
        gh repo create "%NAME%" --public --description "Free Path of Exile 2 campaign tracker" --homepage "https://%LOGIN%.github.io/%NAME%/"
        if errorlevel 1 goto fail
    )
    git remote add origin "https://github.com/%LOGIN%/%NAME%.git"
)
git push -u origin main
if errorlevel 1 goto fail

echo [3/3] Turning on GitHub Pages...
gh api "repos/%LOGIN%/%NAME%/pages" >nul 2>nul
if errorlevel 1 (
    gh api -X POST "repos/%LOGIN%/%NAME%/pages" -f "source[branch]=main" -f "source[path]=/" >nul
    if errorlevel 1 goto fail
)
echo.
echo Done! In 1-2 minutes the site is live:
echo   https://%LOGIN%.github.io/%NAME%/
pause
exit /b 0

:fail
echo.
echo Something went wrong. Copy the text above and send it to Claude.
pause
exit /b 1
