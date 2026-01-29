export class TagService {
    private taskTags: Map<number, string[]>;

    constructor() {
        this.taskTags = new Map<number, string[]>();
    }

    addTag(taskId: number, tag: string): void {
        if (!this.taskTags.has(taskId)) {
            this.taskTags.set(taskId, []);
        }
        
        const tags = this.taskTags.get(taskId)!;
        if (!tags.includes(tag)) {
            tags.push(tag);
        }
    }

    removeTag(taskId: number, tag: string): void {
        if (this.taskTags.has(taskId)) {
            const tags = this.taskTags.get(taskId)!;
            this.taskTags.set(taskId, tags.filter(t => t !== tag));
        }
    }

    getTags(taskId: number): string[] {
        return this.taskTags.get(taskId) || [];
    }

    getTasksByTag(tag: string): number[] {
        const taskIds: number[] = [];
        
        this.taskTags.forEach((tags, taskId) => {
            if (tags.includes(tag)) {
                taskIds.push(taskId);
            }
        });
        
        return taskIds;
    }
}   