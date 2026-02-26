const { contextBridge } = require("electron/renderer");

contextBridge.exposeInMainWorld("electronAPI", {});
