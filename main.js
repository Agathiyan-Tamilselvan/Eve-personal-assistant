const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let backendProcess;

function startBackend() {
    backendProcess = spawn('python', [path.join(__dirname, 'backend', 'app.py')]);

    backendProcess.stdout.on('data', data => {
        console.log(`Backend: ${data}`);
    });

    backendProcess.stderr.on('data', data => {
        console.error(`Backend Error: ${data}`);
    });

    backendProcess.on('close', code => {
        console.log(`Backend exited with code ${code}`);
    });
}

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: true
        }
    });

    win.loadFile('public/index.html');
}

app.whenReady().then(() => {
    startBackend();
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        if (backendProcess) backendProcess.kill();
        app.quit();
    }
});
