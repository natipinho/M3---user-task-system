export class AssignmentService {
    taskToUsers: Map<number, Set<number>>;
    userToTasks: Map<number, Set<number>>;

    constructor() {
        this.taskToUsers = new Map<number, Set<number>>();
        this.userToTasks = new Map<number, Set<number>>();
    }

    assignUser(taskId: number, userId: number): void {
        if (!this.taskToUsers.has(taskId)) {
            this.taskToUsers.set(taskId, new Set<number>());
        }
        this.taskToUsers.get(taskId)!.add(userId);

        if (!this.userToTasks.has(userId)) {
            this.userToTasks.set(userId, new Set<number>());
        }
        this.userToTasks.get(userId)!.add(taskId);
    }

    unassignUser(taskId: number, userId: number): void {
        if (this.taskToUsers.has(taskId)) {
            this.taskToUsers.get(taskId)!.delete(userId);
        }

        if (this.userToTasks.has(userId)) {
            this.userToTasks.get(userId)!.delete(taskId);
        }
    }

    getUsersFromTask(taskId: number): number[] {
        const users = this.taskToUsers.get(taskId);
        return users ? Array.from(users) : [];
    }

    getTasksFromUser(userId: number): number[] {
        const tasks = this.userToTasks.get(userId);
        return tasks ? Array.from(tasks) : [];
    }
}