import { TaskClass } from '../models/TaskClass.js';
import { TaskStatus } from '../tasks/taskStatus.js';
import { TaskPriority } from '../tasks/taskPriority.js';
import { Category } from '../tasks/category.js';


const tasks: TaskClass[] = [];

export function addTask(task: TaskClass): void {
    tasks.push(task);
}

export function removeTask(id: number): void {
    const index = tasks.findIndex(t => t.getId() === id);
    if (index !== -1) {
        tasks.splice(index, 1);
    }
}

export function getTaskById(id: number): TaskClass | undefined {
    return tasks.find(t => t.getId() === id);
}

export function getAllTasks(): TaskClass[] {
    return [...tasks];
}

export function getCompletedTasks(): TaskClass[] {
    return tasks.filter(t => t.completed);
}

export function getPendingTasks(): TaskClass[] {
    return tasks.filter(t => !t.completed);
}

export function getTasksByStatus(status: TaskStatus): TaskClass[] {
    return tasks.filter(t => t.status === status);
}

export function getTasksByCategory(category: Category): TaskClass[] {
    return tasks.filter(t => t.category === category);
}

export function getTasksByPriority(priority: TaskPriority): TaskClass[] {
    return tasks.filter(t => t.priority === priority);
}

export function searchTasksByTitle(query: string): TaskClass[] {
    const lowerQuery = query.toLowerCase();
    return tasks.filter(t => t.title.toLowerCase().includes(lowerQuery));
}

export function sortTasksByTitle(ascending: boolean = true): TaskClass[] {
    return [...tasks].sort((a, b) => {
        return ascending 
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);
    });
}

export function clearCompletedTasks(): void {
    const completed = tasks.filter(t => t.completed);
    completed.forEach(t => removeTask(t.getId()));
}
