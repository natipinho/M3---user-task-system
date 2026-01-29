import { TaskStatus } from '../tasks/taskStatus.js';
export class AutomationRulesService {
    constructor(notificationService, deadlineService, assignmentService) {
        this.notificationService = notificationService;
        this.deadlineService = deadlineService;
        this.assignmentService = assignmentService;
    }
    applyRules(task) {
        if (task.status === TaskStatus.COMPLETED) {
            console.log(`[AUTO LOG] Task #${task.id} completed at ${new Date().toISOString()}`);
        }
        if (task.status === TaskStatus.BLOCKED) {
            const userIds = this.assignmentService.getUsersFromTask(task.id);
            this.notificationService.notifyGroup(userIds, `Task #${task.id} is now BLOCKED`);
        }
        if (this.deadlineService.isExpired(task.id) && task.status !== TaskStatus.BLOCKED) {
            task.moveTo(TaskStatus.BLOCKED);
            console.log(`[AUTO] Task #${task.id} moved to BLOCKED due to deadline expiration`);
        }
    }
    applyUserRules(user) {
        if (!user.active) {
            const taskIds = this.assignmentService.getTasksFromUser(user.id);
            taskIds.forEach(taskId => {
                this.assignmentService.unassignUser(taskId, user.id);
            });
            console.log(`[AUTO] Removed all assignments for inactive user #${user.id}`);
        }
    }
}
//# sourceMappingURL=automationService.js.map