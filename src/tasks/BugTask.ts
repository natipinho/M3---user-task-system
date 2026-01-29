import { ITask } from './ITask.js';
import { TaskStatus } from './taskStatus.js';
import { Category } from './category.js';
import { TaskPriority } from './taskPriority.js';

export class BugTask implements ITask {
    id: number;
    title: string;
    completed: boolean;
    status: TaskStatus;
    category: Category;
    dateCompleted?: Date;
    priority?: TaskPriority;

    constructor(id: number, title: string) {
        this.id = id;
        this.title = title;
        this.completed = false;
        this.status = TaskStatus.ASSIGNED;
        this.category = 'Bug';
    }

    getType(): string {
        return 'Bug';
    }

    moveTo(status: TaskStatus): void {
        // Validar transição
        if (this.status === TaskStatus.COMPLETED && status !== TaskStatus.COMPLETED) {
            throw new Error("Cannot move completed Bug task back.");
        }

        // Atualizar estado
        this.status = status;

        // Marcar completed se necessário
        if (status === TaskStatus.COMPLETED) {
            this.completed = true;
            this.dateCompleted = new Date();
        } else {
            this.completed = false;
            this.dateCompleted = undefined;
        }
    }
}