import React, { useState, useEffect } from 'react';

export default function TaskModal({ isOpen, onClose, onSave, task, isSaving }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setStatus(task.status || 'pending');
      setPriority(task.priority || 'medium');
      setDueDate(task.dueDate ? task.dueDate.split('T')[0] : '');
    } else {
      setTitle('');
      setDescription('');
      setStatus('pending');
      setPriority('medium');
      setDueDate('');
    }
    setFormError('');
  }, [task, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Task title is required.');
      return;
    }

    onSave({
      id: task ? task.id : null,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate: dueDate || null
    });
  };

  return (
    <div class="modal-backdrop" onClick={onClose}>
      <div class="modal-card" onClick={(e) => e.stopPropagation()}>
        <div class="modal-header">
          <h3>{task ? `Edit Task (${task.id.substring(task.id.length - 6)})` : 'Create New Task'}</h3>
          <button class="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} class="modal-body">
          {formError && (
            <div class="error-banner" style={{ padding: '0.6rem 0.8rem', margin: 0 }}>
              <div class="error-banner-content">
                <span>⚠️</span>
                <div>{formError}</div>
              </div>
            </div>
          )}

          <div class="form-group">
            <label htmlFor="modalTaskTitle">
              Task Title <span class="required">*</span>
            </label>
            <input
              id="modalTaskTitle"
              type="text"
              required
              placeholder="e.g. Implement user authentication middleware"
              maxLength={150}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div class="form-group">
            <label htmlFor="modalTaskDesc">Description</label>
            <textarea
              id="modalTaskDesc"
              rows={3}
              placeholder="Detailed notes, requirements, or links..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div class="form-row">
            <div class="form-group half">
              <label htmlFor="modalTaskStatus">Status</label>
              <select
                id="modalTaskStatus"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div class="form-group half">
              <label htmlFor="modalTaskPriority">Priority</label>
              <select
                id="modalTaskPriority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label htmlFor="modalTaskDueDate">Due Date</label>
            <input
              id="modalTaskDueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              disabled={isSaving}
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" class="btn btn-primary" disabled={isSaving}>
              {isSaving ? (
                <>
                  <span class="spinner"></span> Saving...
                </>
              ) : (
                'Save Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
