import React from 'react';

export default function TaskCard({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
  isUpdating,
  isDeleting
}) {
  const isCompleted = task.status === 'completed';

  const formatStatusLabel = (status) => {
    if (status === 'in-progress') return 'In Progress';
    return status ? status.charAt(0).toUpperCase() + status.slice(1) : '';
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div class={`task-card ${isCompleted ? 'completed-card' : ''}`}>
      <div class="task-card-header">
        <div class="task-badges">
          <span class={`badge badge-${task.status}`}>
            {formatStatusLabel(task.status)}
          </span>
          <span class={`badge badge-priority-${task.priority}`}>
            Priority: {task.priority ? task.priority.toUpperCase() : ''}
          </span>
        </div>
        <span class="task-id">ID: {task.id ? task.id.substring(task.id.length - 6) : ''}</span>
      </div>

      <div class="task-body">
        <h3>{task.title}</h3>
        <p class="task-description">
          {task.description || 'No additional details provided.'}
        </p>
      </div>

      <div class="task-meta">
        <div class="due-date">
          <span>📅</span> <span>{formatDate(task.dueDate)}</span>
        </div>
        <div class="task-actions">
          <button
            class="action-btn"
            disabled={isUpdating || isDeleting}
            onClick={() => onToggleStatus(task)}
          >
            {isUpdating ? (
              <>
                <span class="spinner"></span> Updating...
              </>
            ) : isCompleted ? (
              '↩ Reopen'
            ) : (
              '✓ Complete'
            )}
          </button>
          <button
            class="action-btn"
            disabled={isUpdating || isDeleting}
            onClick={() => onEdit(task)}
          >
            ✏ Edit
          </button>
          <button
            class="action-btn delete-btn"
            disabled={isUpdating || isDeleting}
            onClick={() => onDelete(task.id)}
          >
            {isDeleting ? (
              <>
                <span class="spinner"></span> Deleting...
              </>
            ) : (
              '🗑 Delete'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
