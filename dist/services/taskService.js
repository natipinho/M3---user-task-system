const tasks = [];
export function addTask(task) {
    tasks.push(task);
}
export function removeTask(id) {
    const index = tasks.findIndex(t => t.getId() === id);
    if (index !== -1) {
        tasks.splice(index, 1);
    }
}
export function getTaskById(id) {
    return tasks.find(t => t.getId() === id);
}
export function getAllTasks() {
    return [...tasks];
}
export function getCompletedTasks() {
    return tasks.filter(t => t.completed);
}
export function getPendingTasks() {
    return tasks.filter(t => !t.completed);
}
export function getTasksByStatus(status) {
    return tasks.filter(t => t.status === status);
}
export function getTasksByCategory(category) {
    return tasks.filter(t => t.category === category);
}
export function getTasksByPriority(priority) {
    return tasks.filter(t => t.priority === priority);
}
export function searchTasksByTitle(query) {
    const lowerQuery = query.toLowerCase();
    return tasks.filter(t => t.title.toLowerCase().includes(lowerQuery));
}
export function sortTasksByTitle(ascending = true) {
    return [...tasks].sort((a, b) => {
        return ascending
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);
    });
}
export function clearCompletedTasks() {
    const completed = tasks.filter(t => t.completed);
    completed.forEach(t => removeTask(t.getId()));
}
//# sourceMappingURL=taskService.js.map