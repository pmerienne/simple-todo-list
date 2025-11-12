/**
 * TaskBoard component - main board with three status columns
 */
import { taskService } from '../services/taskService.js';
import { createTaskColumn } from './TaskColumn.js';
import { createTaskForm } from './TaskForm.js';

/**
 * Group tasks by status
 */
function groupTasksByStatus(tasks) {
  const grouped = {
    TODO: [],
    DOING: [],
    DONE: [],
  };

  tasks.forEach((task) => {
    if (grouped[task.status]) {
      grouped[task.status].push(task);
    }
  });

  return grouped;
}

/**
 * Create and manage the task board
 */
export function createTaskBoard(containerId) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container with id "${containerId}" not found`);
    return;
  }

  let tasks = [];

  /**
   * Show create task form
   */
  function showCreateForm() {
    const formModal = createTaskForm({
      onSuccess: () => loadTasks(),
    });
    document.body.appendChild(formModal);
  }

  /**
   * Handle task drop between columns
   */
  async function handleTaskDrop(taskId, newStatus) {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const oldStatus = task.status;
    if (oldStatus === newStatus) return;

    // Optimistic update
    task.status = newStatus;
    render();

    try {
      await taskService.moveTask(taskId, newStatus);
      await loadTasks();
    } catch (error) {
      console.error('Failed to move task:', error);
      // Rollback on error
      task.status = oldStatus;
      render();
    }
  }

  /**
   * Render the board
   */
  function render() {
    container.innerHTML = '';

    // Add header with create button
    const header = document.createElement('div');
    header.className = 'board-header';

    const title = document.createElement('h1');
    title.textContent = 'Task Board';

    const createButton = document.createElement('button');
    createButton.className = 'btn btn-primary';
    createButton.textContent = '+ New Task';
    createButton.onclick = showCreateForm;

    header.appendChild(title);
    header.appendChild(createButton);

    const board = document.createElement('div');
    board.className = 'task-board';

    const grouped = groupTasksByStatus(tasks);

    ['TODO', 'DOING', 'DONE'].forEach((status) => {
      const column = createTaskColumn(status, grouped[status], handleTaskDrop, loadTasks);
      board.appendChild(column);
    });

    container.appendChild(header);
    container.appendChild(board);
  }

  /**
   * Load tasks from API
   */
  async function loadTasks() {
    try {
      const response = await taskService.fetchTasks();
      tasks = response.tasks || [];
      render();
    } catch (error) {
      console.error('Failed to load tasks:', error);
      container.innerHTML = '<div class="error">Failed to load tasks. Please try again.</div>';
    }
  }

  // Initialize
  loadTasks();

  // Return public API
  return {
    reload: loadTasks,
  };
}
