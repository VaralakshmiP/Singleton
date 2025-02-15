export class NotificationManager{
    private notifications: string[] = [];
    private static instance: NotificationManager;
    private constructor() {
    }
    static getInstance() {
        if (!NotificationManager.instance) {
            NotificationManager.instance = new NotificationManager();
        }
        return NotificationManager.instance;
    }
    addNotification(newNotification) {
        if (this.notifications.find(notifyEle => notifyEle === newNotification)) {
            console.log("Duplicate notificatin.....")
        } else {
            this.notifications = [...this.notifications, newNotification];
        }
    }
    removeNotification(removeNotify) {
        console.log("remove", removeNotify, this.notifications)
        this.notifications = this.notifications.filter(notifyEle => notifyEle !== removeNotify);
    }
    retrieveAllNotifications() {
        return this.notifications
    }
}


console.log("Task manager")
const taskManager = NotificationManager.getInstance();
taskManager.addNotification('Security alert')
console.log('All notifications', taskManager.retrieveAllNotifications());

console.log("Dashboard")
const dashboard = NotificationManager.getInstance();
console.log('are same instances?', dashboard === taskManager);
dashboard.addNotification('System error');
dashboard.addNotification('Invalid Input');
console.log('All notifications', dashboard.retrieveAllNotifications());

console.log("Chat manager")
const chatManager = NotificationManager.getInstance();
chatManager.addNotification('System error');
console.log('All notifications', chatManager.retrieveAllNotifications());
chatManager.removeNotification('Security alert');
console.log('All notifications', chatManager.retrieveAllNotifications());

