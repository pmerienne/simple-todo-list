/**
 * Task service - API operations for tasks
 */
import { api } from './api.js';

export const taskService = {
  /**
   * Fetch all tasks
   */
  async fetchTasks(status = null) {
    const endpoint = status ? `/tasks?status=${status}` : '/tasks';
    return await api.get(endpoint);
  },

  /**
   * Get a single task by ID
   */
  async getTask(taskId) {
    return await api.get(`/tasks/${taskId}`);
  },

  /**
   * Create a new task
   */
  async createTask(taskData) {
    return await api.post('/tasks', taskData);
  },

  /**
   * Update a task (full update)
   */
  async updateTask(taskId, taskData) {
    return await api.put(`/tasks/${taskId}`, taskData);
  },

  /**
   * Partial update of a task
   */
  async partialUpdateTask(taskId, taskData) {
    return await api.patch(`/tasks/${taskId}`, taskData);
  },

  /**
   * Delete a task
   */
  async deleteTask(taskId) {
    return await api.delete(`/tasks/${taskId}`);
  },

  /**
   * Move a task to a different status and/or position
   */
  async moveTask(taskId, status, position = null) {
    const data = { status };
    if (position !== null) {
      data.order_position = position;
    }
    return await api.patch(`/tasks/${taskId}`, data);
  },
};
