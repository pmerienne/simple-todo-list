/**
 * TaskForm component - create/edit task form
 */
import { validateTaskForm } from '../utils/validation.js';
import { taskService } from '../services/taskService.js';

/**
 * Create task form modal
 */
export function createTaskForm(options = {}) {
  const { task = null, onSuccess, onCancel } = options;
  const isEdit = !!task;

  // Create modal overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';

  // Create modal
  const modal = document.createElement('div');
  modal.className = 'modal';

  // Modal header
  const header = document.createElement('h2');
  header.className = 'modal-header';
  header.textContent = isEdit ? 'Edit Task' : 'Create New Task';

  // Create form
  const form = document.createElement('form');
  form.className = 'task-form';

  // Title input
  const titleGroup = createFormGroup(
    'title',
    'Title',
    'text',
    task?.title || '',
    true,
    'Enter task title'
  );

  // Due date input
  const dueDateGroup = createFormGroup(
    'due_date',
    'Due Date',
    'date',
    task?.due_date || '',
    true
  );

  // Priority select
  const priorityGroup = createSelectGroup(
    'priority',
    'Priority',
    [
      { value: '', label: 'None' },
      { value: 'HIGH', label: 'High' },
      { value: 'MEDIUM', label: 'Medium' },
      { value: 'LOW', label: 'Low' },
    ],
    task?.priority || ''
  );

  // Tag input
  const tagGroup = createFormGroup('tag', 'Tag', 'text', task?.tag || '', false, 'Optional tag');

  // Form buttons
  const buttonGroup = document.createElement('div');
  buttonGroup.className = 'form-buttons';

  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.className = 'btn btn-secondary';
  cancelButton.textContent = 'Cancel';
  cancelButton.onclick = () => {
    overlay.remove();
    if (onCancel) onCancel();
  };

  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'btn btn-primary';
  submitButton.textContent = isEdit ? 'Save Changes' : 'Create Task';

  buttonGroup.appendChild(cancelButton);
  buttonGroup.appendChild(submitButton);

  // Assemble form
  form.appendChild(titleGroup);
  form.appendChild(dueDateGroup);
  form.appendChild(priorityGroup);
  form.appendChild(tagGroup);
  form.appendChild(buttonGroup);

  // Handle form submission
  form.onsubmit = async (e) => {
    e.preventDefault();

    // Clear previous errors
    clearFormErrors(form);

    // Get form data
    const formData = new FormData(form);
    const data = {
      title: formData.get('title'),
      due_date: formData.get('due_date'),
      priority: formData.get('priority') || null,
      tag: formData.get('tag') || null,
    };

    // Validate
    const errors = validateTaskForm(data);
    if (errors) {
      displayFormErrors(form, errors);
      return;
    }

    // Submit
    try {
      submitButton.disabled = true;
      submitButton.textContent = 'Saving...';

      if (isEdit) {
        await taskService.partialUpdateTask(task.id, data);
      } else {
        await taskService.createTask(data);
      }

      overlay.remove();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Failed to save task:', error);
      displayFormErrors(form, { _general: error.message || 'Failed to save task' });
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = isEdit ? 'Save Changes' : 'Create Task';
    }
  };

  // Assemble modal
  modal.appendChild(header);
  modal.appendChild(form);
  overlay.appendChild(modal);

  // Close on overlay click
  overlay.onclick = (e) => {
    if (e.target === overlay) {
      overlay.remove();
      if (onCancel) onCancel();
    }
  };

  return overlay;
}

/**
 * Create form group
 */
function createFormGroup(name, label, type, value, required, placeholder = '') {
  const group = document.createElement('div');
  group.className = 'form-group';

  const labelEl = document.createElement('label');
  labelEl.htmlFor = name;
  labelEl.textContent = label;
  if (required) {
    const req = document.createElement('span');
    req.className = 'required';
    req.textContent = ' *';
    labelEl.appendChild(req);
  }

  const input = document.createElement('input');
  input.type = type;
  input.id = name;
  input.name = name;
  input.value = value;
  input.required = required;
  if (placeholder) input.placeholder = placeholder;

  const error = document.createElement('div');
  error.className = 'form-error';
  error.id = `${name}-error`;

  group.appendChild(labelEl);
  group.appendChild(input);
  group.appendChild(error);

  return group;
}

/**
 * Create select group
 */
function createSelectGroup(name, label, options, value) {
  const group = document.createElement('div');
  group.className = 'form-group';

  const labelEl = document.createElement('label');
  labelEl.htmlFor = name;
  labelEl.textContent = label;

  const select = document.createElement('select');
  select.id = name;
  select.name = name;

  options.forEach((opt) => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    if (opt.value === value) option.selected = true;
    select.appendChild(option);
  });

  const error = document.createElement('div');
  error.className = 'form-error';
  error.id = `${name}-error`;

  group.appendChild(labelEl);
  group.appendChild(select);
  group.appendChild(error);

  return group;
}

/**
 * Display form errors
 */
function displayFormErrors(form, errors) {
  Object.entries(errors).forEach(([field, message]) => {
    if (field === '_general') {
      // Display general error at top of form
      let generalError = form.querySelector('.form-error-general');
      if (!generalError) {
        generalError = document.createElement('div');
        generalError.className = 'form-error-general';
        form.insertBefore(generalError, form.firstChild);
      }
      generalError.textContent = message;
    } else {
      const errorEl = form.querySelector(`#${field}-error`);
      if (errorEl) {
        errorEl.textContent = message;
        const input = form.querySelector(`#${field}`);
        if (input) input.classList.add('invalid');
      }
    }
  });
}

/**
 * Clear form errors
 */
function clearFormErrors(form) {
  const generalError = form.querySelector('.form-error-general');
  if (generalError) generalError.remove();

  form.querySelectorAll('.form-error').forEach((el) => (el.textContent = ''));
  form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
}
