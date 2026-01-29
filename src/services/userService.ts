import { UserClass } from '../models/UserClass.js';

const users: UserClass[] = [];

export function addUser(user: UserClass): void {
    users.push(user);
}

export function removeUser(id: number): void {
    const index = users.findIndex(u => u.getId() === id);
    if (index !== -1) {
        users.splice(index, 1);
    }
}

export function getAllUsers(): UserClass[] {
    return [...users];
}

export function getActiveUsers(): UserClass[] {
    return users.filter(u => u.active);
}

export function getInactiveUsers(): UserClass[] {
    return users.filter(u => !u.active);
}

export function sortUsersByName(ascending: boolean = true): UserClass[] {
    return [...users].sort((a, b) => {
        return ascending 
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });
}
