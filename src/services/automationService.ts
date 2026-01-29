import { ITask } from '../tasks/ITask.js';
import { TaskStatus } from '../tasks/taskStatus.js';
import { NotificationService } from './notificationService.js';
import { DeadlineService } from './deadlineService.js';
import { AssignmentService } from './assignmentService.js';

export class AutomationRulesService {
    private notificationService: NotificationService;
    private deadlineService: DeadlineService;
    private assignmentService: AssignmentService;

    constructor(
        notificationService: NotificationService,
        deadlineService: DeadlineService,
        assignmentService: AssignmentService
    ) {
        this.notificationService = notificationService;
        this.deadlineService = deadlineService;
        this.assignmentService = assignmentService;
    }

    applyRules(task: ITask): void {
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

    applyUserRules(user: { id: number; active: boolean }): void {
        if (!user.active) {
            const taskIds = this.assignmentService.getTasksFromUser(user.id);
            taskIds.forEach(taskId => {
                this.assignmentService.unassignUser(taskId, user.id);
            });
            console.log(`[AUTO] Removed all assignments for inactive user #${user.id}`);
        }
    }
}