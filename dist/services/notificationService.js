export class NotificationService {
    notifyUser(userId, message) {
        console.log(`[Notification to User #${userId}] ${message}`);
    }
    notifyGroup(userIds, message) {
        userIds.forEach(userId => {
            this.notifyUser(userId, message);
        });
        console.log(`GROUP: ${userIds.length} users were notified.`);
    }
    notifyAdmins(message) {
        console.log(`Attenttion ADMIN: ${message}`);
        const adminIds = [1, 2];
        this.notifyGroup(adminIds, message);
    }
}
//# sourceMappingURL=notificationService.js.map