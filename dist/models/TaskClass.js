import { BaseEntity } from './BaseEntity.js';
import { TaskStatus } from '../tasks/taskStatus.js';
import { TaskPriority } from '../tasks/taskPriority.js';
export class TaskClass extends BaseEntity {
    constructor(id, title, category = 'Work', priority = TaskPriority.MEDIUM) {
        super(id);
        this._title = title;
        this._completed = false;
        this._status = TaskStatus.CREATED;
        this._category = category;
        this._priority = priority;
    }
    // Getters
    get title() {
        return this._title;
    }
    get completed() {
        return this._completed;
    }
    get status() {
        return this._status;
    }
    get category() {
        return this._category;
    }
    get dateCompleted() {
        return this._dateCompleted;
    }
    get priority() {
        return this._priority;
    }
    // Setters
    set title(value) {
        if (!value || value.trim().length === 0) {
            throw new Error('Title cannot be empty');
        }
        this._title = value.trim();
    }
    set category(value) {
        this._category = value;
    }
    set priority(value) {
        this._priority = value;
    }
    markCompleted() {
        this._completed = true;
        this._dateCompleted = new Date();
        this._status = TaskStatus.COMPLETED;
    }
    markIncomplete() {
        this._completed = false;
        this._dateCompleted = undefined;
        this._status = TaskStatus.IN_PROGRESS;
    }
    toggleCompleted() {
        if (this._completed) {
            this.markIncomplete();
        }
        else {
            this.markCompleted();
        }
    }
    moveTo(newStatus) {
        const validTransitions = {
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
    getType() {
        return 'task';
    }
}
//# sourceMappingURL=TaskClass.js.map