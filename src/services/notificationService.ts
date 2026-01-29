export class NotificationService {
    notifyUser(userId: number, message: string): void {
        console.log(`[Notification to User #${userId}] ${message}`);
    }

    notifyGroup(userIds: number[], message: string): void {
        userIds.forEach(userId => {
            this.notifyUser(userId, message);
        });
        console.log(`GROUP: ${userIds.length} users were notified.`);
    }

    notifyAdmins(message: string): void {
        console.log(`Attenttion ADMIN: ${message}`);
        const adminIds = [1, 2]; 
        this.notifyGroup(adminIds, message);
    }
}