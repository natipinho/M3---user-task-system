import { UserRole } from './userRole.js';

export function canCreateTask(role: UserRole): boolean {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER,
        UserRole.MEMBER
    ].includes(role);
}

export function canEditTask(role: UserRole): boolean {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER,
        UserRole.MEMBER
    ].includes(role);
}

export function canDeleteTask(role: UserRole): boolean {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER
    ].includes(role);
}

export function canAssignTask(role: UserRole): boolean {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER
    ].includes(role);
}