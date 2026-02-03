export class RatingSystem {
    constructor() {
        this.ratings = new Map();
    }
    rate(item, value) {
        if (value < 1 || value > 5) {
            throw new Error('Rating must be between 1 and 5');
        }
        if (!this.ratings.has(item)) {
            this.ratings.set(item, []);
        }
        this.ratings.get(item).push(value);
    }
    getAverage(item) {
        const itemRatings = this.ratings.get(item);
        if (!itemRatings || itemRatings.length === 0) {
            return 0;
        }
        const sum = itemRatings.reduce((acc, rating) => acc + rating, 0);
        return sum / itemRatings.length;
    }
    getRatings(item) {
        return this.ratings.get(item) || [];
    }
}
//# sourceMappingURL=RatingSystem.js.map