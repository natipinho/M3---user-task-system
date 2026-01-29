export class StatisticsService {
    constructor(tasks, users) {
        this.tasks = tasks;
        this.users = users;
    }
    countUsers() {
        return this.users.length;
    }
    countTasks() {
        return this.tasks.length;
    }
    countCompletedTasks() {
        return this.tasks.filter(task => task.completed).length;
    }
    countActiveTasks() {
        return this.tasks.filter(task => !task.completed).length;
    }
    tasksByStatus() {
        const statusCount = {};
        this.tasks.forEach(task => {
            const status = task.status;
            statusCount[status] = (statusCount[status] || 0) + 1;
        });
        return statusCount;
    }
}
//# sourceMappingURL=statisticsService.js.map