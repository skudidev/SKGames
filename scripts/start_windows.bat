@echo off
setlocal
cd /d "%~dp0\.."

echo Starting Blockwood Game Center...
if not exist "backend\static\index.html" (
    echo Frontend bundle not found. Building frontend...
    pushd frontend
    call npm install
    call npm run build
    popd
)

python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
endlocal
