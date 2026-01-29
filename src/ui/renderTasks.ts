import { TaskClass } from '../models/TaskClass.js';
import { formatDate } from '../utils/dateUtils.js';
import { showTaskModal } from './modalManager.js';

export function renderTasks(tasks: TaskClass[], containerId: string = 'task-container'): void {
    const container = document.getElementById(containerId);
    
    if (!container) {
        console.error(`Container #${containerId} not found`);
        return;
    }

    container.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        if (task.completed) {
            li.classList.add('completed');
        }


        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.className = 'task-checkbox';
        checkbox.addEventListener('change', () => {
            task.toggleCompleted();
            renderTasks(tasks, containerId);
        });

        const titleSpan = document.createElement('span');
        titleSpan.className = 'task-title';
        titleSpan.textContent = task.title;

        const categoryTag = document.createElement('select');
        categoryTag.className = `category-tag tag-${task.category.toLowerCase()}`;
        ['Work', 'Study', 'Personal'].forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            if (cat === task.category) option.selected = true;
            categoryTag.appendChild(option);
        });
        categoryTag.addEventListener('change', () => {
            task.category = categoryTag.value as any;
            renderTasks(tasks, containerId);
        });

        const priorityBadge = document.createElement('span');
        priorityBadge.className = `priority-badge priority-${task.priority.toLowerCase()}`;
        priorityBadge.textContent = task.priority;

        const assignedBadge = document.createElement('span');
        assignedBadge.className = 'assigned-badge';

        const controlsDiv = document.createElement('div');
        controlsDiv.className = 'task-controls';

        const editBtn = document.createElement('button');
        editBtn.className = 'btn-edit';
        editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
        editBtn.title = 'Edit task';
        editBtn.addEventListener('click', () => {
            showTaskModal(task, () => renderTasks(tasks, containerId));
        });

        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-remove';
        removeBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
        removeBtn.title = 'Remove task';
        removeBtn.addEventListener('click', () => {
            if (confirm(`Remove task "${task.title}"?`)) {
                const event = new CustomEvent('task:remove', { detail: { taskId: task.getId() } });
                document.dispatchEvent(event);
            }
        });

        controlsDiv.appendChild(categoryTag);
        controlsDiv.appendChild(priorityBadge);
        controlsDiv.appendChild(assignedBadge);
        controlsDiv.appendChild(editBtn);
        controlsDiv.appendChild(removeBtn);

        if (task.completed && task.dateCompleted) {
            const dateSpan = document.createElement('span');
            dateSpan.className = 'date-completed';
            dateSpan.textContent = `Completed: ${formatDate(task.dateCompleted)}`;
            li.appendChild(checkbox);
            li.appendChild(titleSpan);
            li.appendChild(dateSpan);
            li.appendChild(controlsDiv);
        } else {
            li.appendChild(checkbox);
            li.appendChild(titleSpan);
            li.appendChild(controlsDiv);
        }

        container.appendChild(li);
    });
}
