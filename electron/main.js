const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let mainWindow;
let backendProcess;

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on("ready", () => {
    startBackend();
    createWindow();
  });

  function createWindow() {
    if (mainWindow) return;

    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      },
      show: false, // لا تظهر النافذة حتى يتم التأكد من تحميل المحتوى
    });

    const frontendPath = path.join(__dirname, "../frontend/dist/index.html");

    mainWindow.loadURL(`file://${frontendPath}`).catch((err) => {
      console.error("فشل تحميل الواجهة الأمامية:", err);
      showErrorDialog("خطأ في التحميل", "فشل تحميل واجهة التطبيق");
      app.quit();
    });

    mainWindow.once("ready-to-show", () => {
      mainWindow.show();
    });

    mainWindow.on("closed", () => {
      mainWindow = null;
    });
  }

  function startBackend() {
    try {
      // المسار إلى ملف الخادم الرئيسي
      const backendPath = path.join(
        process.resourcesPath,
        "backend/dist/main.js"
      );

      // إعداد متغيرات البيئة
      const env = {
        ...process.env,
        NODE_ENV: app.isPackaged ? "production" : "development",
        DB_STORAGE: path.join(app.getPath("userData"), "app.sqlite"),
        JWT_SECRET: "abood",
        JWT_EXPIRATION: "1d",
        SEED_ADMIN_EMAIL: "nouran@gmail.com",
        SEED_ADMIN_NAME: "nouran",
        SEED_ADMIN_PASSWORD: "123456789",
        PORT: "3000",
      };

      // تشغيل الخادم كعملية منفصلة
      backendProcess = spawn("node", [backendPath], {
        stdio: "pipe",
        env: env,
      });

      // تسجيل إخراج الخادم
      backendProcess.stdout.on("data", (data) => {
        console.log(`[الخادم] ${data}`);
      });

      // التقاط أخطاء الخادم
      backendProcess.stderr.on("data", (data) => {
        console.error(`[خطأ في الخادم] ${data}`);
      });

      // معالجة أخطاء التشغيل
      backendProcess.on("error", (err) => {
        console.error("فشل تشغيل الخادم:", err);
        dialog.showErrorBox(
          "خطأ في الخادم",
          `فشل تشغيل الخادم: ${err.message}`
        );
      });

      // معالجة إنهاء الخادم
      backendProcess.on("exit", (code, signal) => {
        console.log(`انتهت عملية الخادم (${code}, ${signal})`);
        if (code !== 0) {
          dialog.showErrorBox(
            "توقف الخادم",
            `${code} ${signal} توقف الخادم بشكل غير متوقع`
          );
        }
        backendProcess = null;
      });

      if (!app.isPackaged) {
        backendProcess.unref(); // يسمح بإغلاق التطبيق الرئيسي دون التأثير على الخادم (في التطوير فقط)
      }

      return true;
    } catch (err) {
      console.error("خطأ في بدء تشغيل الخادم:", err);
      dialog.showErrorBox("خطأ فادح", `تعذر تشغيل الخادم: ${err.message}`);
      return false;
    }
  }
  function showErrorDialog(title, message) {
    if (mainWindow) {
      dialog.showMessageBox(mainWindow, {
        type: "error",
        title: title,
        message: message,
        buttons: ["حسنا"],
      });
    } else {
      dialog.showErrorBox(title, message);
    }
  }

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("activate", () => {
    if (mainWindow === null) createWindow();
  });

  app.on("before-quit", () => {
    if (backendProcess) {
      backendProcess.kill();
      backendProcess = null;
    }
  });
}
