/**
 * usage-notify.js（海湖版停用）
 * 原版會把使用情形送到阿凱老師的 Cloud Function `notifyUsage`。
 * 海湖版依使用者 2026-12-16 決定移除流量計數：本檔改為 no-op，
 * 不送出任何資料、不寫佇列；保留 window.UsageNotify 介面讓既有呼叫不報錯，
 * 並清除舊版留下的佇列與裝置識別。
 */
(function () {
    'use strict';
    try {
        localStorage.removeItem('un_queue_v1');
        localStorage.removeItem('un_device_v1');
    } catch (e) { /* ignore */ }
    var noop = function () {};
    window.UsageNotify = {
        init: noop, login: noop, classCreate: noop, feature: noop,
        error: noop, pet: noop, petError: noop, syncConflict: noop,
        syncUpgrade: noop, dataAction: noop
    };
})();
