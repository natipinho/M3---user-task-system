const users = [];
export function addUser(user) {
    users.push(user);
}
export function removeUser(id) {
    const index = users.findIndex(u => u.getId() === id);
    if (index !== -1) {
        users.splice(index, 1);
    }
}
export function getAllUsers() {
    return [...users];
}
export function getActiveUsers() {
    return users.filter(u => u.active);
}
export function getInactiveUsers() {
    return users.filter(u => !u.active);
}
export function sortUsersByName(ascending = true) {
    return [...users].sort((a, b) => {
        return ascending
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });
}
//# sourceMappingURL=userService.js.map