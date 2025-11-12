/**
 * Input validation utilities
 */

/**
 * Validate task title
 */
export function validateTitle(title) {
  if (!title || !title.trim()) {
    return 'Title is required';
  }
  if (title.length > 200) {
    return 'Title must be 200 characters or less';
  }
  return null;
}

/**
 * Validate due date
 */
export function validateDueDate(dateString) {
  if (!dateString) {
    return 'Due date is required';
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return 'Invalid date format';
  }

  return null;
}

/**
 * Validate tag
 */
export function validateTag(tag) {
  if (tag && tag.length > 50) {
    return 'Tag must be 50 characters or less';
  }
  return null;
}

/**
 * Validate entire task form
 */
export function validateTaskForm(formData) {
  const errors = {};

  const titleError = validateTitle(formData.title);
  if (titleError) errors.title = titleError;

  const dueDateError = validateDueDate(formData.due_date);
  if (dueDateError) errors.due_date = dueDateError;

  const tagError = validateTag(formData.tag);
  if (tagError) errors.tag = tagError;

  return Object.keys(errors).length > 0 ? errors : null;
}
