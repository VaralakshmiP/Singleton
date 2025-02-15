"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationManager = void 0;
var NotificationManager = /** @class */ (function () {
    function NotificationManager() {
        this.notifications = [];
    }
    NotificationManager.getInstance = function () {
        if (!NotificationManager.instance) {
            NotificationManager.instance = new NotificationManager();
        }
        return NotificationManager.instance;
    };
    NotificationManager.prototype.addNotification = function (newNotification) {
        if (this.notifications.find(function (notifyEle) { return notifyEle === newNotification; })) {
            console.log("Duplicate notificatin.....");
        }
        else {
            this.notifications = __spreadArray(__spreadArray([], this.notifications, true), [newNotification], false);
        }
    };
    NotificationManager.prototype.removeNotification = function (removeNotify) {
        console.log("remove", removeNotify, this.notifications);
        this.notifications = this.notifications.filter(function (notifyEle) { return notifyEle !== removeNotify; });
    };
    NotificationManager.prototype.retrieveAllNotifications = function () {
        return this.notifications;
    };
    return NotificationManager;
}());
exports.NotificationManager = NotificationManager;
console.log("Task manager");
var taskManager = NotificationManager.getInstance();
taskManager.addNotification('Security alert');
console.log('All notifications', taskManager.retrieveAllNotifications());
console.log("Dashboard");
var dashboard = NotificationManager.getInstance();
console.log('are same instances?', dashboard === taskManager);
dashboard.addNotification('System error');
dashboard.addNotification('Invalid Input');
console.log('All notifications', dashboard.retrieveAllNotifications());
console.log("Chat manager");
var chatManager = NotificationManager.getInstance();
chatManager.addNotification('System error');
console.log('All notifications', chatManager.retrieveAllNotifications());
chatManager.removeNotification('Security alert');
console.log('All notifications', chatManager.retrieveAllNotifications());
