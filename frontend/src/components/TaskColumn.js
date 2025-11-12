/**
 * TaskColumn component - displays a status column with tasks
 */
import { createTaskCard } from './TaskCard.js';

/**
 * Get column title
 */
function getColumnTitle(status) {
  const titles = {
    TODO: 'To Do',
    DOING: 'In Progress',
    DONE: 'Done',
  };
  return titles[status] || status;
}

/**
 * Create a task column element
 */
export function createTaskColumn(status, tasks, onDrop, onRefresh) {
  const column = document.createElement('div');
  column.className = 'task-column';
  column.dataset.status = status;

  // Column header
  const header = document.createElement('div');
  header.className = 'column-header';

  const title = document.createElement('h2');
  title.className = 'column-title';
  title.textContent = getColumnTitle(status);

  const count = document.createElement('span');
  count.className = 'column-count';
  count.textContent = tasks.length;

  header.appendChild(title);
  header.appendChild(count);

  // Task container
  const taskContainer = document.createElement('div');
  taskContainer.className = 'task-container';

  // Add tasks
  tasks.forEach((task) => {
    const card = createTaskCard(task, onRefresh);
    taskContainer.appendChild(card);
  });

  // Drag over event
  column.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    column.classList.add('drag-over');
  });

  // Drag leave event
  column.addEventListener('dragleave', (e) => {
    if (e.target === column) {
      column.classList.remove('drag-over');
    }
  });

  // Drop event
  column.addEventListener('drop', async (e) => {
    e.preventDefault();
    column.classList.remove('drag-over');

    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && onDrop) {
      await onDrop(taskId, status);
    }
  });

  column.appendChild(header);
  column.appendChild(taskContainer);

  return column;
}
