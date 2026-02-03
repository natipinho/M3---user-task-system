import { UserClass } from '../models/UserClass.js';
import { AssignmentService } from '../services/assignmentService.js';
import { SystemConfig } from '../services/SystemConfig.js';
import { showUserModal } from './modalManager.js';

const assignmentService = new AssignmentService();

export function renderUsers(users: UserClass[], containerId: string = 'user-container'): void {
    const container = document.getElementById(containerId);

    if (!container) {
        console.error(`Container #${containerId} not found`);
        return;
    }

    container.innerHTML = '';

    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';

        const taskCount = assignmentService.getTasksFromUser(user.getId()).length;

        card.innerHTML = `
            <div class="user-card-header">
                <h3>${user.name}</h3>
                <span class="user-role-badge ${user.role.toLowerCase()}">${user.role}</span>
            </div>
            <div class="user-card-body">
                <p class="user-email">${user.email}</p>
                <p class="user-tasks">📋 Assigned tasks: <strong>${taskCount}</strong></p>
                <p class="user-status">
                    Status: <span class="status-badge ${user.active ? 'active' : 'inactive'}">
                        ${user.active ? '✓ Active' : '✗ Inactive'}
                    </span>
                </p>
            </div>
            <div class="user-card-actions">
                <button class="btn-toggle ${user.active ? 'btn-deactivate' : 'btn-activate'}" 
                        title="${user.active ? 'Deactivate' : 'Activate'}">
                    ${user.active ? 'Deactivate' : 'Activate'}
                </button>
                <button class="btn-details" title="View details">
                    <i class="fa-solid fa-info"></i>
                </button>
                <button class="btn-remove" title="Remove user">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        `;

        const toggleBtn = card.querySelector('.btn-toggle') as HTMLButtonElement;
        const detailsBtn = card.querySelector('.btn-details') as HTMLButtonElement;
        const removeBtn = card.querySelector('.btn-remove') as HTMLButtonElement;

        toggleBtn.addEventListener('click', () => {
            user.toggleActive();
            renderUsers(users, containerId);
        });

        detailsBtn.addEventListener('click', () => {
            showUserModal(user);
        });

        removeBtn.addEventListener('click', () => {
            if (confirm(`Remove user ${user.name}?`)) {
                const event = new CustomEvent('user:remove', { detail: { userId: user.getId() } });
                document.dispatchEvent(event);
            }
        });

        container.appendChild(card);
    });
}

