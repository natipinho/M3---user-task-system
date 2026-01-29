import { ITask } from '../tasks/ITask.js';

export class StatisticsService {
    private tasks: ITask[];
    private users: any[];

    constructor(tasks: ITask[], users: any[]) {
        this.tasks = tasks;
        this.users = users;
    }

    countUsers(): number {
        return this.users.length;
    }

    countTasks(): number {
        return this.tasks.length;
    }

    countCompletedTasks(): number {
        return this.tasks.filter(task => task.completed).length;
    }

    countActiveTasks(): number {
        return this.tasks.filter(task => !task.completed).length;
    }

    tasksByStatus(): { [key: string]: number } {
        const statusCount: { [key: string]: number } = {};
        
        this.tasks.forEach(task => {
            const status = task.status;
            statusCount[status] = (statusCount[status] || 0) + 1;
        });
        
        return statusCount;
    }
}