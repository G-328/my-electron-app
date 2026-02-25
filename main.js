const {
  app,
  ipcMain,
  dialog,
  BrowserWindow,
  Menu,
  MessageChannelMain,
} = require("electron/main");
const path = require("node:path");

if (app.isPackaged) {
  require("update-electron-app")();
}
require("dotenv").config();

const handleFileOpen = async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog();
  if (!canceled) {
    return filePaths[0];
  }
};
const handleSetTitle = (event, title) => {
  const webContents = event.sender;
  const win = BrowserWindow.fromWebContents(webContents);
  win.setTitle(title);
};

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  const menu = Menu.buildFromTemplate([
    {
      label: app.name,
      submenu: [
        {
          label: "Increment",
          click: () => win.webContents.send("update-counter", 1),
        },
        {
          label: "Decrement",
          click: () => win.webContents.send("update-counter", -1),
        },
      ],
    },
  ]);

  Menu.setApplicationMenu(menu);
  win.loadFile("index.html");

  // Open the DevTools in development mode only.
  if (process.env.NODE_ENV === "development") {
    win.webContents.openDevTools();
  }
};

app.whenReady().then(() => {
  ipcMain.on("set-title", handleSetTitle);
  ipcMain.handle("dialog:openFile", handleFileOpen);
  ipcMain.on("counter-value", (_event, value) => {
    console.log(value); // will print value to Node console
  });

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
