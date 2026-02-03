import { UserClass } from './models/UserClass.js';
import { TaskClass } from './models/TaskClass.js';
import { UserRole } from './security/userRole.js';
import { TaskPriority } from './tasks/taskPriority.js';
import {
    addUser,
    getAllUsers,
    getActiveUsers,
    getInactiveUsers,
    sortUsersByName
} from './services/userService.js';

import {
    addTask,
    getAllTasks,
    getPendingTasks,
    searchTasksByTitle,
    sortTasksByTitle,
    clearCompletedTasks
} from './services/taskService.js';

import {
    renderUsers,
    renderTasks,
    renderUserStats,
} from './ui/index.js';

import { SystemConfig } from './services/SystemConfig.js';
import { IdGenerator } from './utils/IdGenerator.js';
import { SystemLogger } from './logs/systemLogger.js';
import { GlobalValidators } from './utils/GlobalValidator.js';
import { BusinessRules } from './services/BusinessRules.js';
import { EntityList } from './utils/EntityList.js';
import { SimpleCache } from './utils/SimpleCache.js';
import { Favorites } from './utils/Favorites.js';
import { Paginator } from './utils/Paginator.js';
import { TagManager } from './utils/TagManager.js';
import { WatcherSystem } from './utils/WatcherSystem.js';
import { PriorityManager } from './utils/PriorityManager.js';
import { RatingSystem } from './utils/RatingSystem.js';
import { DependencyGraph } from './utils/DependencyGraph.js';



let currentUserFilter: 'all' | 'active' | 'inactive' = 'all';
let currentTaskFilter: 'all' | 'pending' | 'completed' = 'all';

function initializeData(): void {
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

}

function renderAll(): void {
    updateUserList();
    updateTaskList();
    renderUserStats();
}

function updateUserList(): void {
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

function updateTaskList(): void {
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


function setupUserControls(): void {
    const nameInput = document.getElementById('user-name-input') as HTMLInputElement;
    const emailInput = document.getElementById('user-email-input') as HTMLInputElement;
    const addUserBtn = document.getElementById('add-user-btn') as HTMLButtonElement;
    const userSearchInput = document.getElementById('user-search-input') as HTMLInputElement;
    const sortUserBtn = document.getElementById('sort-user-btn') as HTMLButtonElement;
    const filterActiveBtn = document.getElementById('filter-active-btn') as HTMLButtonElement;
    const filterInactiveBtn = document.getElementById('filter-inactive-btn') as HTMLButtonElement;
    const filterAllUsersBtn = document.getElementById('filter-all-users-btn') as HTMLButtonElement;
    const warningDiv = document.getElementById('user-warning') as HTMLDivElement;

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
        } catch (error: any) {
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

function setupTaskControls(): void {
    const taskInput = document.getElementById('task-input') as HTMLInputElement;
    const addTaskBtn = document.getElementById('add-task-btn') as HTMLButtonElement;
    const taskSearchInput = document.getElementById('task-search-input') as HTMLInputElement;
    const sortTaskBtn = document.getElementById('sort-task-btn') as HTMLButtonElement;
    const clearCompletedBtn = document.getElementById('clear-completed-btn') as HTMLButtonElement;
    const filterPendingBtn = document.getElementById('filter-pending-btn') as HTMLButtonElement;
    const filterCompletedBtn = document.getElementById('filter-completed-btn') as HTMLButtonElement;
    const filterAllTasksBtn = document.getElementById('filter-all-tasks-btn') as HTMLButtonElement;

    let sortAscending = true;

    // Adicionar tarefa
    addTaskBtn?.addEventListener('click', () => {
        const title = taskInput.value.trim();

        if (!title) return;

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

function init(): void {
    console.log('🚀 Initializing Project Management System...');

    initializeData();

    //teste Guiados 5 - EX7
    console.log('---- teste Guiados 5 - EX7')
    SystemConfig.setEnvironment('development');

    const info = SystemConfig.getInfo();
    SystemLogger.log(`System started - App: ${info.appName}, Version: ${info.version}, Environment: ${info.environment}`);

    const userId = IdGenerator.generate();
    const taskId = IdGenerator.generate();
    SystemLogger.log(`User #${userId} and Task #${taskId} created`);

    const email = 'teste@email.com';
    if (GlobalValidators.isValidEmail(email)) {
        SystemLogger.log(`Email ${email} is valid`);
    } else {
        SystemLogger.log(`Email ${email} is invalid`);
    }

    const isBlocked = false;
    if (BusinessRules.canTaskBeCompleted(isBlocked)) {
        SystemLogger.log(`Task #${taskId} can be completed`);
    } else {
        SystemLogger.log(`Task #${taskId} is blocked`);
    }

    console.log(SystemLogger.getLogs());
    console.log(SystemConfig.getInfo());

    //teste Guiados 6 - EX1
    console.log('---- teste Guiados 6 - EX1')
    const userList = new EntityList<{ id: number, name: string }>();
    userList.add({ id: 1, name: 'Joana' });
    userList.add({ id: 2, name: 'Debora' });

    const taskList = new EntityList<{ id: number, title: string }>();
    taskList.add({ id: 1, title: 'Ir à farmácia' });
    taskList.add({ id: 2, title: 'Pagar conta de luz' });

    console.log(userList.getAll());
    console.log(taskList.getAll());

    //teste Guiados 6 - EX2
    console.log('---- teste Guiados 6 - EX2')
    const userCache = new SimpleCache<number, { id: number, name: string }>(); //como já é essa tipagem no ex anterior, ele funciona sem
    userCache.set(1, { id: 1, name: 'Joana' });
    console.log(userCache.get(1));

    const taskCache = new SimpleCache<number, { id: number, title: string }>();
    taskCache.set(10, { id: 1, title: 'Ir à farmácia' });
    console.log(taskCache.get(10));

    //teste Guiados 6 - EX3
    console.log('---- teste Guiados 6 - EX3')
    const user1 = { id: 1, name: 'Alice' };
    const user2 = { id: 2, name: 'Bob' };
    const user3 = { id: 3, name: 'Amanda' };
    const user4 = { id: 4, name: 'Brian' };

    const favUsers = new Favorites<typeof user1>();
    favUsers.add(user1);
    favUsers.add(user2);
    favUsers.add(user3);
    favUsers.add(user4);
    favUsers.remove(user1);

    console.log(favUsers.getAll());

    //teste Guiados 6 - EX4
    console.log('---- teste Guiados 6 - EX4')
    const paginator = new Paginator();
    const page1 = paginator.paginate(userList.getAll(), 1, 2);
    const page2 = paginator.paginate(userList.getAll(), 2, 2);
    const page3 = paginator.paginate(userList.getAll(), 3, 2); //analisar

    console.log(page1);
    console.log(page2);
    console.log(page3);

    //teste Autonomos 6 - EX1
    console.log('---- teste Autonomos 6 - EX1')
    const tagManager = new TagManager<TaskClass>();
    const tasks = getAllTasks();
    const firstTask = tasks[0];

    tagManager.addTag(firstTask, 'urgente');
    tagManager.addTag(firstTask, 'backend');
    console.log('Tags da Tarefa:', tagManager.getTags(firstTask));

    //teste Autonomos 6 - EX2
    console.log('---- teste Autonomos 6 - EX2')
    const watcherSystem = new WatcherSystem<TaskClass, UserClass>();
    let allTasks = getAllTasks();
    const allUsers = getAllUsers();

    if (allTasks[0] && allUsers[0] && allUsers[1]) {
        watcherSystem.watch(allTasks[0], allUsers[0]);
        watcherSystem.watch(allTasks[0], allUsers[1]);
        console.log('Watchers da tarefa:', watcherSystem.getWatchers(allTasks[0]));
    }
    //teste Autonomos 6 - EX3
    console.log('---- teste Autonomos 6 - EX3')
    const priorityManager = new PriorityManager<TaskClass>();
    const allOfTasks = getAllTasks();

    if (allOfTasks[0] && allOfTasks[1]) {
        priorityManager.setPriority(allOfTasks[0], 10);
        priorityManager.setPriority(allOfTasks[1], 5);
        console.log('Prioridade tarefa 0:', priorityManager.getPriority(allTasks[0]));
        console.log('Todas as prioridades:', priorityManager.getAll());
    }

    //teste Autonomos 6 - EX4
    console.log('---- teste Autonomos 6 - EX4')
    const ratedTasks = getAllTasks();

    const ratingSystem = new RatingSystem<TaskClass>();
    if (allTasks[0]) {
        ratingSystem.rate(ratedTasks[0], 5);
        ratingSystem.rate(ratedTasks[0], 3);
        console.log('Rating average:', ratingSystem.getAverage(allTasks[0]));
    }

    //teste Autonomos 6 - EX5
    console.log('---- teste Autonomos 6 - EX5')
    const depGraph = new DependencyGraph<TaskClass>();
    if (ratedTasks[0] && ratedTasks[1] && ratedTasks[2]) {
        depGraph.addDependency(ratedTasks[1], ratedTasks[0]);
        depGraph.addDependency(ratedTasks[2], ratedTasks[1]);
        console.log('Task 1 dependencies:', depGraph.getDependencies(ratedTasks[1]));
        console.log('Does task 1 have dependencies?', depGraph.hasDependencies(ratedTasks[1]));
    }

    //inicialização
    console.log('---- inicialização')
    setupUserControls();
    setupTaskControls();
    renderAll();
    console.log('✅ System ready!');

}


init();
