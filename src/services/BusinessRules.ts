export class BusinessRules {

    //utilizador pode ser desativado APENAS se o número de tasks for 0
    static canUserBeDeactivated(activeTasks: number): boolean {
        return activeTasks === 0;
    }

    //retorna TRUE apenas se a tarefa NÃO ESTIVER bloqueada
    static canTaskBeCompleted(isBlocked: boolean): boolean {
        return !isBlocked;
    }

    //retorna TRUE apenas se estiver ATIVO
    static canAssignTask(active: boolean): boolean {
        return active;
    }

    //retorna TRUE se o título for maior que 5 caracteres
    static isValidTitle(title: string): boolean {
        return title.trim().length >= 5;
    }
}
