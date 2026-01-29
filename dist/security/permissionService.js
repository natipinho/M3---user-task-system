import { UserRole } from './userRole.js';
export function canCreateTask(role) {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER,
        UserRole.MEMBER
    ].includes(role);
}
export function canEditTask(role) {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER,
        UserRole.MEMBER
    ].includes(role);
}
export function canDeleteTask(role) {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER
    ].includes(role);
}
export function canAssignTask(role) {
    return [
        UserRole.ADMIN,
        UserRole.MANAGER
    ].includes(role);
}
//# sourceMappingURL=permissionService.js.map