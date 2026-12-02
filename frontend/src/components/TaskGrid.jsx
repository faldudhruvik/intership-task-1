import React from 'react';
import TaskCard from './TaskCard.jsx';

export default function TaskGrid({
  tasks,
  loading,
  statusFilter,
  priorityFilter,
  onToggleStatus,
  onEdit,
  onDelete,
  updatingId,
  deletingId,
  onOpenCreateModal
}) {
  const getSectionTitle = () => {
    let title = 'Tasks';
    if (statusFilter === 'pending') title = 'Pending Tasks';
    else if (statusFilter === 'in-progress') title = 'In Progress Tasks';
    else if (statusFilter === 'completed') title = 'Completed Tasks';
    else title = 'All Tasks';

    if (priorityFilter && priorityFilter !== 'all') {
      const priorityLabel = priorityFilter.charAt(0).toUpperCase() + priorityFilter.slice(1);
      title += ` (${priorityLabel} Priority)`;
    }

    return title;
  };

  return (
    <section class="tasks-section">
      <div class="section-header">
        <h2>{getSectionTitle()}</h2>
        <span class="count-badge">
          {loading ? 'Loading...' : `${tasks.length} item${tasks.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {loading ? (
        <div class="tasks-grid">
          {[1, 2, 3].map((item) => (
            <div key={item} class="skeleton-card">
              <div class="skeleton-line" style={{ width: '40%', height: '20px' }}></div>
              <div class="skeleton-line" style={{ width: '80%', height: '24px' }}></div>
              <div class="skeleton-line" style={{ width: '100%', height: '40px' }}></div>
              <div class="skeleton-line" style={{ width: '60%', height: '16px' }}></div>
            </div>
          ))}
        </div>
      ) : tasks.length > 0 ? (
        <div class="tasks-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onEdit={onEdit}
              onDelete={onDelete}
              isUpdating={updatingId === task.id}
              isDeleting={deletingId === task.id}
            />
          ))}
        </div>
      ) : (
        <div class="empty-state">
          <div class="empty-icon">📜</div>
          <h3>No Tasks Found</h3>
          <p>No tasks match your current query or MongoDB database is empty.</p>
          <button class="btn btn-secondary" onClick={onOpenCreateModal}>
            + Create a Task
          </button>
        </div>
      )}
    </section>
  );
}
