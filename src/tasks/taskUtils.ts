import { ITask } from "./ITask.js";

export function processTask(task: ITask){
    const type = task.getType();
    
    switch(type) {
        case 'bug':
            return `BUG task: ${task.title}`;
        case 'work':
            return `WORK task: ${task.title}`;
        case 'study':
            return `STUDY task: ${task.title}`;
        case 'personal':
            return `PERSONAL task: ${task.title}`;
        default:
            return `✓ Processing: ${task.title}`;
    }
}
