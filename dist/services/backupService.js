export class BackupService {
    constructor(tasks, users, assignmentService) {
        this.tasks = tasks;
        this.users = users;
        this.assignmentService = assignmentService;
    }
    exportUsers() {
        return [...this.users];
    }
    exportTasks() {
        return [...this.tasks];
    }
    exportAssignments() {
        const assignments = [];
        this.tasks.forEach(task => {
            const userIds = this.assignmentService.getUsersFromTask(task.id);
            assignments.push({ taskId: task.id, userIds });
        });
        return assignments;
    }
    exportAll() {
        return {
            users: this.exportUsers(),
            tasks: this.exportTasks(),
            assignments: this.exportAssignments()
        };
    }
}
//# sourceMappingURL=backupService.js.map