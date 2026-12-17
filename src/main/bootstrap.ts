import { app } from "electron";

// 先拿锁，再同步加载会注册 IPC、读写用户数据的主进程模块。
if (app.requestSingleInstanceLock()) {
  require("./index");
} else {
  app.quit();
}
