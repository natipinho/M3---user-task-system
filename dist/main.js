import { UserClass } from './models/UserClass.js';
import { TaskClass } from './models/TaskClass.js';
import { UserRole } from './security/userRole.js';
import { TaskPriority } from './tasks/taskPriority.js';
import { addUser, getAllUsers, getActiveUsers, getInactiveUsers, sortUsersByName } from './services/userService.js';
import { addTask, getAllTasks, getPendingTasks, searchTasksByTitle, sortTasksByTitle, clearCompletedTasks } from './services/taskService.js';
import { renderUsers, renderTasks, renderUserStats, } from './ui/index.js';
let currentUserFilter = 'all';
let currentTaskFilter = 'all';
function initializeData() {
    const admin = new UserClass(1, 'Admin User', 'admin@system.com', UserRole.ADMIN);
    const manager = new UserClass(2, 'Melinda Gates', 'melinda@microsoft.com', UserRole.MANAGER);
    const member1 = new UserClass(3, 'Bill Gates', 'bill@microsoft.com', UserRole.MEMBER);
    const member2 = new UserClass(4, 'Alice Johnson', 'alice@example.com', UserRole.MEMBER);
    addUser(admin);
    addUser(manager);
    addUser(member1);
    addUser(member2);
    const task1 = new TaskClass(1, 'Study TypeScript', 'Study', TaskPriority.HIGH);
    const task2 = new TaskClass(2, 'Confirm meeting', 'Work', TaskPriority.MEDIUM);
    const task3 = new TaskClass(3, 'Grocery shop', 'Personal', TaskPriority.LOW);
    const task4 = new TaskClass(4, 'Review code', 'Work', TaskPriority.HIGH);
    const task5 = new TaskClass(5, 'Prepare presentation', 'Work', TaskPriority.CRITICAL);
    addTask(task1);
    addTask(task2);
    addTask(task3);
    addTask(task4);
    addTask(task5);
    function renderAll() {
        updateUserList();
        updateTaskList();
        renderUserStats();
    }
    function updateUserList() {
        let users = getAllUsers();
        switch (currentUserFilter) {
            case 'active':
                users = getActiveUsers();
                break;
            case 'inactive':
                users = getInactiveUsers();
                break;
        }
        renderUsers(users, 'user-container');
    }
    function updateTaskList() {
        let tasks = getAllTasks();
        switch (currentTaskFilter) {
            case 'pending':
                tasks = getPendingTasks();
                break;
            case 'completed':
                tasks = tasks.filter(t => t.completed);
                break;
        }
        renderTasks(tasks, 'task-list');
    }
    function setupUserControls() {
        const nameInput = document.getElementById('user-name-input');
        const emailInput = document.getElementById('user-email-input');
        const addUserBtn = document.getElementById('add-user-btn');
        const userSearchInput = document.getElementById('user-search-input');
        const sortUserBtn = document.getElementById('sort-user-btn');
        const filterActiveBtn = document.getElementById('filter-active-btn');
        const filterInactiveBtn = document.getElementById('filter-inactive-btn');
        const filterAllUsersBtn = document.getElementById('filter-all-users-btn');
        const warningDiv = document.getElementById('user-warning');
        let sortAscending = true;
        addUserBtn?.addEventListener('click', () => {
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            if (!name || !email) {
                warningDiv.innerHTML = '<p class="warning">⚠️ Fill in all fields!</p>';
                return;
            }
            try {
                const newUser = new UserClass(Date.now(), name, email, UserRole.MEMBER);
                addUser(newUser);
                nameInput.value = '';
                emailInput.value = '';
                warningDiv.innerHTML = '';
                renderAll();
            }
            catch (error) {
                warningDiv.innerHTML = `<p class="warning">⚠️ ${error.message}</p>`;
            }
        });
        // Limpar warning ao digitar
        nameInput?.addEventListener('input', () => warningDiv.innerHTML = '');
        emailInput?.addEventListener('input', () => warningDiv.innerHTML = '');
        sortUserBtn?.addEventListener('click', () => {
            const sorted = sortUsersByName(sortAscending);
            sortAscending = !sortAscending;
            sortUserBtn.textContent = sortAscending ? 'Sort A-Z' : 'Sort Z-A';
            renderUsers(sorted, 'user-container');
        });
        // Filtros
        filterActiveBtn?.addEventListener('click', () => {
            currentUserFilter = 'active';
            updateUserList();
        });
        filterInactiveBtn?.addEventListener('click', () => {
            currentUserFilter = 'inactive';
            updateUserList();
        });
        filterAllUsersBtn?.addEventListener('click', () => {
            currentUserFilter = 'all';
            updateUserList();
        });
    }
    function setupTaskControls() {
        const taskInput = document.getElementById('task-input');
        const addTaskBtn = document.getElementById('add-task-btn');
        const taskSearchInput = document.getElementById('task-search-input');
        const sortTaskBtn = document.getElementById('sort-task-btn');
        const clearCompletedBtn = document.getElementById('clear-completed-btn');
        const filterPendingBtn = document.getElementById('filter-pending-btn');
        const filterCompletedBtn = document.getElementById('filter-completed-btn');
        const filterAllTasksBtn = document.getElementById('filter-all-tasks-btn');
        let sortAscending = true;
        // Adicionar tarefa
        addTaskBtn?.addEventListener('click', () => {
            const title = taskInput.value.trim();
            if (!title)
                return;
            const newTask = new TaskClass(Date.now(), title, 'Work', TaskPriority.MEDIUM);
            addTask(newTask);
            taskInput.value = '';
            renderAll();
        });
        // enter para adicionar
        taskInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTaskBtn.click();
            }
        });
        //pesquisar tarefa
        taskSearchInput?.addEventListener('input', () => {
            const query = taskSearchInput.value;
            const results = searchTasksByTitle(query);
            renderTasks(results, 'task-list');
        });
        //ordenar tarefas
        sortTaskBtn?.addEventListener('click', () => {
            const sorted = sortTasksByTitle(sortAscending);
            sortAscending = !sortAscending;
            sortTaskBtn.textContent = sortAscending ? 'Sort A-Z' : 'Sort Z-A';
            renderTasks(sorted, 'task-list');
        });
        //limpar completadas
        clearCompletedBtn?.addEventListener('click', () => {
            clearCompletedTasks();
            renderAll();
        });
        filterPendingBtn?.addEventListener('click', () => {
            currentTaskFilter = 'pending';
            updateTaskList();
        });
        filterCompletedBtn?.addEventListener('click', () => {
            currentTaskFilter = 'completed';
            updateTaskList();
        });
        filterAllTasksBtn?.addEventListener('click', () => {
            currentTaskFilter = 'all';
            updateTaskList();
        });
    }
    function init() {
        console.log('🚀 Initializing Project Management System...');
        initializeData();
        setupUserControls();
        setupTaskControls();
        renderAll();
        console.log('✅ System ready!');
    }
    init();
}
//# sourceMappingURL=main.js.map