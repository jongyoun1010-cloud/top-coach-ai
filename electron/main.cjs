const { app, BrowserWindow, shell, dialog } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");

let mainWindow;
let updateCheckStarted = false;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 1120,
    minHeight: 760,
    backgroundColor: "#101318",
    title: "Top Coach AI",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (!app.isPackaged) {
    mainWindow.loadURL("http://127.0.0.1:5173");
    mainWindow.webContents.openDevTools({ mode: "detach" });
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.on("closed", () => { mainWindow = null; });
}

function setupAutoUpdates() {
  // 개발 모드에서는 업데이트를 확인하지 않습니다.
  if (!app.isPackaged || updateCheckStarted) return;
  updateCheckStarted = true;

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.allowDowngrade = false;

  autoUpdater.on("error", (error) => {
    console.error("Top Coach AI updater error:", error);
  });

  autoUpdater.on("update-available", async (info) => {
    const result = await dialog.showMessageBox(mainWindow, {
      type: "info",
      title: "Top Coach AI 업데이트",
      message: `새 버전 v${info.version}이(가) 있습니다.`,
      detail: "업데이트를 다운로드할까요? 다운로드 후 설치를 위해 앱을 다시 시작할 수 있습니다.",
      buttons: ["다운로드", "나중에"],
      defaultId: 0,
      cancelId: 1,
      noLink: true
    });

    if (result.response === 0) {
      autoUpdater.downloadUpdate();
    }
  });

  autoUpdater.on("update-not-available", () => {
    console.log("Top Coach AI is up to date.");
  });

  autoUpdater.on("download-progress", (progress) => {
    console.log(`Update download: ${Math.round(progress.percent)}%`);
  });

  autoUpdater.on("update-downloaded", async (info) => {
    const result = await dialog.showMessageBox(mainWindow, {
      type: "info",
      title: "업데이트 다운로드 완료",
      message: `Top Coach AI v${info.version} 업데이트가 준비됐습니다.`,
      detail: "지금 다시 시작하면 업데이트가 설치됩니다. 나중에 종료할 때도 설치됩니다.",
      buttons: ["지금 다시 시작", "나중에"],
      defaultId: 0,
      cancelId: 1,
      noLink: true
    });

    if (result.response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  const check = () => autoUpdater.checkForUpdates().catch((error) => {
    console.error("Could not check for updates:", error);
  });

  // 앱 시작 직후 네트워크가 준비될 시간을 조금 준 뒤 확인합니다.
  setTimeout(check, 4000);
  // 앱이 계속 켜져 있어도 6시간마다 새 버전을 확인합니다.
  setInterval(check, 6 * 60 * 60 * 1000);
}

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdates();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
