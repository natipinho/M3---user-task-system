export class DeadlineService {
    constructor() {
        this.deadlines = new Map();
    }
    setDeadline(taskId, date) {
        this.deadlines.set(taskId, date);
    }
    isExpired(taskId) {
        const deadline = this.deadlines.get(taskId);
        if (!deadline) {
            return false;
        }
        return deadline.getTime() < new Date().getTime();
    }
    getExpiredTasks() {
        const expiredTaskIds = [];
        const now = new Date().getTime();
        this.deadlines.forEach((deadline, taskId) => {
            if (deadline.getTime() < now) {
                expiredTaskIds.push(taskId);
            }
        });
        return expiredTaskIds;
    }
}
//# sourceMappingURL=deadlineService.js.map