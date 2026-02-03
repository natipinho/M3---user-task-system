export class WatcherSystem {
    constructor() {
        this.watchers = new Map();
    }
    watch(target, user) {
        if (!this.watchers.has(target)) {
            this.watchers.set(target, []);
        }
        const targetWatchers = this.watchers.get(target);
        if (!targetWatchers.includes(user)) {
            targetWatchers.push(user);
        }
    }
    unwatch(target, user) {
        if (this.watchers.has(target)) {
            const targetWatchers = this.watchers.get(target);
            this.watchers.set(target, targetWatchers.filter(u => u !== user));
        }
    }
    getWatchers(target) {
        return this.watchers.get(target) || [];
    }
}
//# sourceMappingURL=WatcherSystem.js.map