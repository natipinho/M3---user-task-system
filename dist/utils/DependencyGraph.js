export class DependencyGraph {
    constructor() {
        this.graph = new Map();
    }
    addDependency(item, dependsOn) {
        if (!this.graph.has(item)) {
            this.graph.set(item, []);
        }
        const dependencies = this.graph.get(item);
        if (!dependencies.includes(dependsOn)) {
            dependencies.push(dependsOn);
        }
    }
    getDependencies(item) {
        return this.graph.get(item) || [];
    }
    hasDependencies(item) {
        const dependencies = this.graph.get(item);
        return dependencies !== undefined && dependencies.length > 0;
    }
}
//# sourceMappingURL=DependencyGraph.js.map