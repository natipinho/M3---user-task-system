import { BaseEntity } from './BaseEntity.js';
import { TaskStatus } from '../tasks/taskStatus.js';
import { TaskPriority } from '../tasks/taskPriority.js';
import { Category } from '../tasks/category.js';
import { ITask } from '../tasks/ITask.js';


export class TaskClass extends BaseEntity implements ITask {
    _title: string;
    _completed: boolean;
    _status: TaskStatus;
    _category: Category;
    _dateCompleted?: Date;
    _priority: TaskPriority;

    constructor(
        id: number,
        title: string,
        category: Category = 'Work',
        priority: TaskPriority = TaskPriority.MEDIUM
    ) {
        super(id);
        this._title = title;
        this._completed = false;
        this._status = TaskStatus.CREATED;
        this._category = category;
        this._priority = priority;
    }

    // Getters
    get title(): string {
        return this._title;
    }

    get completed(): boolean {
        return this._completed;
    }

    get status(): TaskStatus {
        return this._status;
    }

    get category(): Category {
        return this._category;
    }

    get dateCompleted(): Date | undefined {
        return this._dateCompleted;
    }

    get priority(): TaskPriority {
        return this._priority;
    }

    // Setters
    set title(value: string) {
        if (!value || value.trim().length === 0) {
            throw new Error('Title cannot be empty');
        }
        this._title = value.trim();
    }

    set category(value: Category) {
        this._category = value;
    }

    set priority(value: TaskPriority) {
        this._priority = value;
    }

    markCompleted(): void {
        this._completed = true;
        this._dateCompleted = new Date();
        this._status = TaskStatus.COMPLETED;
    }

    markIncomplete(): void {
        this._completed = false;
        this._dateCompleted = undefined;
        this._status = TaskStatus.IN_PROGRESS;
    }

    toggleCompleted(): void {
        if (this._completed) {
            this.markIncomplete();
        } else {
            this.markCompleted();
        }
    }

    moveTo(newStatus: TaskStatus): void {
        const validTransitions: { [key in TaskStatus]?: TaskStatus[] } = {
            [TaskStatus.CREATED]: [TaskStatus.ASSIGNED, TaskStatus.ARCHIVED],
            [TaskStatus.ASSIGNED]: [TaskStatus.IN_PROGRESS, TaskStatus.BLOCKED],
            [TaskStatus.IN_PROGRESS]: [TaskStatus.BLOCKED, TaskStatus.COMPLETED],
            [TaskStatus.BLOCKED]: [TaskStatus.IN_PROGRESS, TaskStatus.ARCHIVED],
            [TaskStatus.COMPLETED]: [TaskStatus.ARCHIVED],
        };

        const allowed = validTransitions[this._status];
        
        if (!allowed || !allowed.includes(newStatus)) {
            throw new Error(`Invalid transition from ${this._status} to ${newStatus}`);
        }

        this._status = newStatus;

        // Auto-completar se mudou para COMPLETED
        if (newStatus === TaskStatus.COMPLETED) {
            this.markCompleted();
        }
    }

    getType(): string {
        return 'task';
    }
}
