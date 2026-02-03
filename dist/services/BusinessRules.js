export class BusinessRules {
    //utilizador pode ser desativado APENAS se o número de tasks for 0
    static canUserBeDeactivated(activeTasks) {
        return activeTasks === 0;
    }
    //retorna TRUE apenas se a tarefa NÃO ESTIVER bloqueada
    static canTaskBeCompleted(isBlocked) {
        return !isBlocked;
    }
    //retorna TRUE apenas se estiver ATIVO
    static canAssignTask(active) {
        return active;
    }
    //retorna TRUE se o título for maior que 5 caracteres
    static isValidTitle(title) {
        return title.trim().length >= 5;
    }
}
//# sourceMappingURL=BusinessRules.js.map