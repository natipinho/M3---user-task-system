export class Favorites {
    constructor() {
        this.items = [];
    }
    exists(item) {
        return this.items.includes(item);
    }
    add(item) {
        if (!this.exists(item)) {
            this.items.push(item);
        }
    }
    remove(item) {
        this.items = this.items.filter(i => i !== item);
    }
    getAll() {
        return [...this.items];
    }
}
//# sourceMappingURL=Favorites.js.map