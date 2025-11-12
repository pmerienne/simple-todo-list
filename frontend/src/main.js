/**
 * Main application entry point
 */
import './styles/main.css';
import './styles/components.css';
import './styles/board.css';
import { createTaskBoard } from './components/TaskBoard.js';

// Initialize the task board when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  createTaskBoard('app');
});
