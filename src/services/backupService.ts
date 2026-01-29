import { ITask } from '../tasks/ITask.js';
import { AssignmentService } from './assignmentService.js';

export class BackupService {
    private tasks: ITask[];
    private users: any[];
    private assignmentService: AssignmentService;

    constructor(tasks: ITask[], users: any[], assignmentService: AssignmentService) {
        this.tasks = tasks;
        this.users = users;
        this.assignmentService = assignmentService;
    }

    exportUsers(): any[] {
        return [...this.users];
    }

    exportTasks(): ITask[] {
        return [...this.tasks];
    }

    exportAssignments(): { taskId: number; userIds: number[] }[] {
        const assignments: { taskId: number; userIds: number[] }[] = [];
        
        this.tasks.forEach(task => {
            const userIds = this.assignmentService.getUsersFromTask(task.id);
            assignments.push({ taskId: task.id, userIds });
        });
        
        return assignments;
    }

    exportAll(): { users: any[]; tasks: ITask[]; assignments: { taskId: number; userIds: number[] }[] } {
        return {
            users: this.exportUsers(),
            tasks: this.exportTasks(),
            assignments: this.exportAssignments()
        };
    }
}