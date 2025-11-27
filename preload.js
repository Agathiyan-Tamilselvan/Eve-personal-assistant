const { contextBridge, ipcRenderer } = require('electron');

// Whitelisted API for frontend
contextBridge.exposeInMainWorld('electronAPI', {
  callFlask: (data) => ipcRenderer.invoke('call-flask', data),
  platform: process.platform  // Expose other safe props if needed
});
