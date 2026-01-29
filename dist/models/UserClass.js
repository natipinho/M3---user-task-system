import { BaseEntity } from './BaseEntity.js';
import { UserRole } from '../security/userRole.js';
export class UserClass extends BaseEntity {
    constructor(id, name, email, role = UserRole.MEMBER) {
        super(id);
        this._name = name;
        this._email = this.validateEmail(email);
        this._active = true;
        this._role = role;
    }
    // Getters
    get name() {
        return this._name;
    }
    get email() {
        return this._email;
    }
    get active() {
        return this._active;
    }
    get role() {
        return this._role;
    }
    // Setters com validação
    set name(value) {
        if (!value || value.trim().length === 0) {
            throw new Error('Name cannot be empty');
        }
        this._name = value.trim();
    }
    set email(value) {
        this._email = this.validateEmail(value);
    }
    set role(value) {
        this._role = value;
    }
    isActive() {
        return this._active;
    }
    toggleActive() {
        this._active = !this._active;
    }
    getRole() {
        return this._role;
    }
    validateEmail(email) {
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
//# sourceMappingURL=UserClass.js.map