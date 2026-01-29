import { ITask } from '../tasks/ITask.js';
import { TaskStatus } from '../tasks/taskStatus.js';
import { AssignmentService } from './assignmentService.js';

export class SearchService {
    private tasks: ITask[];
    private assignmentService: AssignmentService;

    constructor(tasks: ITask[], assignmentService: AssignmentService) {
        this.tasks = tasks;
        this.assignmentService = assignmentService;
    }

    searchByTitle(text: string): ITask[] {
        return this.tasks.filter(task => 
            task.title.toLowerCase().includes(text.toLowerCase())
        );
    }

    searchByUser(userId: number): ITask[] {
        const taskIds = this.assignmentService.getTasksFromUser(userId);
        return this.tasks.filter(task => taskIds.includes(task.id));
    }

    searchByStatus(status: TaskStatus): ITask[] {
        return this.tasks.filter(task => task.status === status);
    }

    globalSearch(query: string): ITask[] {
        const byTitle = this.searchByTitle(query);
        const byStatus = this.tasks.filter(task => 
            task.status.toLowerCase().includes(query.toLowerCase())
        );
        
        const allResults = [...byTitle, ...byStatus];
        const uniqueResults = Array.from(new Set(allResults));
        
        return uniqueResults;
    }
}