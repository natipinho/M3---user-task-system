import { TaskStatus } from './taskStatus.js';
export class BugTask {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.completed = false;
        this.status = TaskStatus.ASSIGNED;
        this.category = 'Bug';
    }
    getType() {
        return 'Bug';
    }
    moveTo(status) {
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
        }
        else {
            this.completed = false;
            this.dateCompleted = undefined;
        }
    }
}
//# sourceMappingURL=BugTask.js.map