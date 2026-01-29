export class DeadlineService {
    private deadlines: Map<number, Date>;

    constructor() {
        this.deadlines = new Map<number, Date>();
    }

    setDeadline(taskId: number, date: Date): void {
        this.deadlines.set(taskId, date);
    }

    isExpired(taskId: number): boolean {
        const deadline = this.deadlines.get(taskId);
        
        if (!deadline) {
            return false;
        }

        return deadline.getTime() < new Date().getTime();
    }

    getExpiredTasks(): number[] {
        const expiredTaskIds: number[] = [];
        const now = new Date().getTime();

        this.deadlines.forEach((deadline, taskId) => {
            if (deadline.getTime() < now) {
                expiredTaskIds.push(taskId);
            }
        });

        return expiredTaskIds;
    }
}