import { Category } from "./category.js";
import { TaskPriority } from "./taskPriority.js";
import { TaskStatus } from "./taskStatus.js";


export interface ITask {
    id: number;
    title: string;
    completed: boolean;
    status: TaskStatus;
    category: Category;
    dateCompleted?: Date;
    priority?: TaskPriority;

    getType(): string;
    moveTo(status: TaskStatus): void;
}