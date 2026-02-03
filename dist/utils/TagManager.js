export class TagManager {
    constructor() {
        this.tags = new Map();
    }
    addTag(item, tag) {
        if (!this.tags.has(item)) {
            this.tags.set(item, []);
        }
        const itemTags = this.tags.get(item);
        if (!itemTags.includes(tag)) {
            itemTags.push(tag);
        }
    }
    removeTag(item, tag) {
        if (this.tags.has(item)) {
            const itemTags = this.tags.get(item);
            this.tags.set(item, itemTags.filter(t => t !== tag));
        }
    }
    getTags(item) {
        return this.tags.get(item) || [];
    }
}
//# sourceMappingURL=TagManager.js.map