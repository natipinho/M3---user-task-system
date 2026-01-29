export class SearchService {
    constructor(tasks, assignmentService) {
        this.tasks = tasks;
        this.assignmentService = assignmentService;
    }
    searchByTitle(text) {
        return this.tasks.filter(task => task.title.toLowerCase().includes(text.toLowerCase()));
    }
    searchByUser(userId) {
        const taskIds = this.assignmentService.getTasksFromUser(userId);
        return this.tasks.filter(task => taskIds.includes(task.id));
    }
    searchByStatus(status) {
        return this.tasks.filter(task => task.status === status);
    }
    globalSearch(query) {
        const byTitle = this.searchByTitle(query);
        const byStatus = this.tasks.filter(task => task.status.toLowerCase().includes(query.toLowerCase()));
        const allResults = [...byTitle, ...byStatus];
        const uniqueResults = Array.from(new Set(allResults));
        return uniqueResults;
    }
}
//# sourceMappingURL=searchService.js.map