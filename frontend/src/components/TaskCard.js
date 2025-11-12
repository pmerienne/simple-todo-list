/**
 * TaskCard component - displays a single task card
 */
import { createTaskForm } from './TaskForm.js';
import { taskService } from '../services/taskService.js';

/**
 * Format date for display
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Get priority badge class
 */
function getPriorityClass(priority) {
  if (!priority) return '';
  return `priority-${priority.toLowerCase()}`;
}

/**
 * Create a task card element
 */
export function createTaskCard(task, onRefresh) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.draggable = true;
  card.dataset.taskId = task.id;
  card.dataset.status = task.status;

  // Card content container
  const content = document.createElement('div');
  content.className = 'task-content';

  // Title
  const title = document.createElement('h3');
  title.className = 'task-title';
  title.textContent = task.title;

  // Due date
  const dueDate = document.createElement('div');
  dueDate.className = 'task-due-date';
  dueDate.textContent = formatDate(task.due_date);

  // Bottom row (priority and tag)
  const bottomRow = document.createElement('div');
  bottomRow.className = 'task-bottom';

  if (task.priority) {
    const priority = document.createElement('span');
    priority.className = `task-priority ${getPriorityClass(task.priority)}`;
    priority.textContent = task.priority;
    bottomRow.appendChild(priority);
  }

  if (task.tag) {
    const tag = document.createElement('span');
    tag.className = 'task-tag';
    tag.textContent = task.tag;
    bottomRow.appendChild(tag);
  }

  content.appendChild(title);
  content.appendChild(dueDate);
  if (task.priority || task.tag) {
    content.appendChild(bottomRow);
  }

  // Action buttons
  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const editButton = document.createElement('button');
  editButton.className = 'task-action-btn';
  editButton.innerHTML = '✏️';
  editButton.title = 'Edit task';
  editButton.onclick = (e) => {
    e.stopPropagation();
    const formModal = createTaskForm({
      task,
      onSuccess: onRefresh,
    });
    document.body.appendChild(formModal);
  };

  const deleteButton = document.createElement('button');
  deleteButton.className = 'task-action-btn task-delete-btn';
  deleteButton.innerHTML = '🗑️';
  deleteButton.title = 'Delete task';
  deleteButton.onclick = async (e) => {
    e.stopPropagation();
    if (confirm(`Delete task "${task.title}"?`)) {
      try {
        await taskService.deleteTask(task.id);
        if (onRefresh) onRefresh();
      } catch (error) {
        console.error('Failed to delete task:', error);
        alert('Failed to delete task. Please try again.');
      }
    }
  };

  actions.appendChild(editButton);
  actions.appendChild(deleteButton);

  card.appendChild(content);
  card.appendChild(actions);

  // Drag start event
  card.addEventListener('dragstart', (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task.id);
    card.classList.add('dragging');
  });

  // Drag end event
  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
  });

  return card;
}
