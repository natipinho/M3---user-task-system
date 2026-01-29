import { BaseEntity } from './BaseEntity.js';
import { UserRole } from '../security/userRole.js';

export interface IUser {
    id: number;
    name: string;
    email: string;
    active: boolean;
    role: UserRole;
}

export class UserClass extends BaseEntity implements IUser {
    _name: string;
    _email: string;
    _active: boolean;
    _role: UserRole;

    constructor(
        id: number,
        name: string,
        email: string,
        role: UserRole = UserRole.MEMBER
    ) {
        super(id);
        this._name = name;
        this._email = this.validateEmail(email);
        this._active = true;
        this._role = role;
    }

 // Getters
    get name(): string {
        return this._name;
    }

    get email(): string {
        return this._email;
    }

    get active(): boolean {
        return this._active;
    }

    get role(): UserRole {
        return this._role;
    }

    // Setters com validação
    set name(value: string) {
        if (!value || value.trim().length === 0) {
            throw new Error('Name cannot be empty');
        }
        this._name = value.trim();
    }

    set email(value: string) {
        this._email = this.validateEmail(value);
    }

    set role(value: UserRole) {
        this._role = value;
    }

    isActive(): boolean {
        return this._active;
    }

    toggleActive(): void {
        this._active = !this._active;
    }

    getRole(): UserRole {
        return this._role;
    }


    private validateEmail(email: string): string {
        const trimmed = email.trim();
        
        if (trimmed.length < 3) {
            throw new Error('Email too short');
        }
        
        if (!trimmed.includes('@') || !trimmed.includes('.')) {
            throw new Error('Invalid email format');
        }
        
        return trimmed;
    }
}
