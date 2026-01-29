import { UserClass } from '../models/UserClass.js';
import { TaskClass } from '../models/TaskClass.js';
import { getTaskById } from '../services/taskService.js';
import { formatDateTime } from '../utils/dateUtils.js';
import { AssignmentService } from '../services/assignmentService.js';

const assignmentService = new AssignmentService()
let modalElement: HTMLDivElement | null = null;

function getOrCreateModal(): HTMLDivElement {
    if (!modalElement) {
        modalElement = document.createElement('div');
        modalElement.id = 'modal-overlay';
        modalElement.className = 'modal-overlay';
        document.body.appendChild(modalElement);

        modalElement.addEventListener('click', (e) => {
            if (e.target === modalElement) {
                closeModal();
            }
        });
    }
    return modalElement;
}

function closeModal(): void {
    if (modalElement) {
        modalElement.style.display = 'none';
        modalElement.innerHTML = '';
    }
}

export function showUserModal(user: UserClass): void {
    const modal = getOrCreateModal();
    
    const taskIds = assignmentService.getTasksFromUser(user.getId()); 
    const taskCount = taskIds.length; 
    const tasks = taskIds.map(id => getTaskById(id)).filter(t => t !== undefined);


    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';

    modalContent.innerHTML = `
        <span class="modal-close">&times;</span>
        <h2>${user.name}</h2>
        <div class="modal-body">
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>ID:</strong> #${user.getId()}</p>
            <p><strong>Role:</strong> <span class="role-badge ${user.role.toLowerCase()}">${user.role}</span></p>
            <p><strong>Status:</strong> <span class="${user.active ? 'text-success' : 'text-danger'}">
                ${user.active ? '✓ Active' : '✗ Inactive'}
            </span></p>
            <p><strong>Created:</strong> ${formatDateTime(user.getCreatedAt())}</p>
            <p><strong>Assigned Tasks:</strong> ${taskCount}</p>
            ${tasks.length > 0 ? `
                <div class="task-list-modal">
                    <h4>Tasks:</h4>
                    <ul>
                        ${tasks.map(t => `<li>${t!.title} - <em>${t!.status}</em></li>`).join('')}
                    </ul>
                </div>
            ` : ''}
        </div>
    `;

    modal.innerHTML = '';
    modal.appendChild(modalContent);
    modal.style.display = 'flex';

    const closeBtn = modalContent.querySelector('.modal-close') as HTMLSpanElement;
    closeBtn.addEventListener('click', closeModal);
}

export function showTaskModal(task: TaskClass, onSave: () => void): void {
    const modal = getOrCreateModal();

    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';

    const input = document.createElement('input');
    input.type = 'text';
    input.value = task.title;
    input.className = 'modal-input';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.className = 'btn-save';

    const closeBtn = document.createElement('span');
    closeBtn.textContent = '×';
    closeBtn.className = 'modal-close';

    modalContent.innerHTML = '<h3>Edit Task</h3>';
    modalContent.appendChild(closeBtn);
    modalContent.appendChild(input);
    modalContent.appendChild(saveBtn);

    saveBtn.addEventListener('click', () => {
        if (input.value.trim()) {
            task.title = input.value.trim();
            onSave();
            closeModal();
        }
    });

    closeBtn.addEventListener('click', closeModal);

    modal.innerHTML = '';
    modal.appendChild(modalContent);
    modal.style.display = 'flex';
}
