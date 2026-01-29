import { getAllUsers } from '../services/userService.js';
import { getAllTasks } from '../services/taskService.js';
import { StatisticsService } from '../services/statisticsService.js';

// Criar instância do StatisticsService
function getStatsService(): StatisticsService {
    const users = getAllUsers();
    const tasks = getAllTasks();
    return new StatisticsService(tasks, users);
}

export function renderUserStats(containerId: string = 'user-stats'): void {
    const container = document.getElementById(containerId);
    
    if (!container) return;

    const statsService = getStatsService();
    const total = statsService.countUsers();
    const active = getAllUsers().filter(u => u.active).length;
    const inactive = getAllUsers().filter(u => !u.active).length;
    const percentage = total > 0 ? (active / total) * 100 : 0;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fa-solid fa-users"></i>
                <span class="stat-value">${total}</span>
                <span class="stat-label">Total Users</span>
            </div>
            <div class="stat-card stat-success">
                <i class="fa-solid fa-user-check"></i>
                <span class="stat-value">${active}</span>
                <span class="stat-label">Active</span>
            </div>
            <div class="stat-card stat-danger">
                <i class="fa-solid fa-user-xmark"></i>
                <span class="stat-value">${inactive}</span>
                <span class="stat-label">Inactive</span>
            </div>
            <div class="stat-card stat-info">
                <i class="fa-solid fa-chart-line"></i>
                <span class="stat-value">${percentage.toFixed(1)}%</span>
                <span class="stat-label">Active Rate</span>
            </div>
        </div>
    `;
}

export function renderTaskStats(containerId: string = 'task-stats'): void {
    const container = document.getElementById(containerId);
    
    if (!container) return;

    const statsService = getStatsService();
    const total = statsService.countTasks();
    const pending = statsService.countActiveTasks();
    const completed = statsService.countCompletedTasks();
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <i class="fa-solid fa-tasks"></i>
                <span class="stat-value">${total}</span>
                <span class="stat-label">Total Tasks</span>
            </div>
            <div class="stat-card stat-warning">
                <i class="fa-solid fa-clock"></i>
                <span class="stat-value">${pending}</span>
                <span class="stat-label">Pending</span>
            </div>
            <div class="stat-card stat-success">
                <i class="fa-solid fa-check-circle"></i>
                <span class="stat-value">${completed}</span>
                <span class="stat-label">Completed</span>
            </div>
            <div class="stat-card stat-info">
                <i class="fa-solid fa-chart-pie"></i>
                <span class="stat-value">${percentage.toFixed(1)}%</span>
                <span class="stat-label">Completion</span>
            </div>
        </div>
    `;
}