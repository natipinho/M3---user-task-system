export class WatcherSystem<T, U> {
    private watchers: Map<T, U[]>;

    constructor() {
        this.watchers = new Map<T, U[]>();
    }

    watch(target: T, user: U): void {
        if (!this.watchers.has(target)) {
            this.watchers.set(target, []);
        }
        
        const targetWatchers = this.watchers.get(target)!;
        if (!targetWatchers.includes(user)) {
            targetWatchers.push(user);
        }
    }

    unwatch(target: T, user: U): void {
        if (this.watchers.has(target)) {
            const targetWatchers = this.watchers.get(target)!;
            this.watchers.set(target, targetWatchers.filter(u => u !== user));
        }
    }

    getWatchers(target: T): U[] {
        return this.watchers.get(target) || [];
    }
}