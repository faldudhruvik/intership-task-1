import React from 'react';

export default function Header({ tasks, statusFilter, onSelectStatFilter, onOpenCreateModal }) {
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <>
      <header class="site-header">
        <div class="header-container">
          <div class="brand">
            <div class="brand-emblem">❖</div>
            <div class="brand-text">
              <h1>TASK MANAGEMENT SYSTEM</h1>
              <p class="subtitle">Manage Your Tasks</p>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn btn-primary" onClick={onOpenCreateModal}>
              <span class="btn-icon">+</span> Create New Task
            </button>
          </div>
        </div>
      </header>

      <section class="stats-grid">
        <div
          class={`stat-card ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => onSelectStatFilter('all')}
        >
          <div class="stat-number">{totalCount}</div>
          <div class="stat-label">Total Tasks</div>
        </div>
        <div
          class={`stat-card pending ${statusFilter === 'pending' ? 'active' : ''}`}
          onClick={() => onSelectStatFilter('pending')}
        >
          <div class="stat-number">{pendingCount}</div>
          <div class="stat-label">Pending</div>
        </div>
        <div
          class={`stat-card in-progress ${statusFilter === 'in-progress' ? 'active' : ''}`}
          onClick={() => onSelectStatFilter('in-progress')}
        >
          <div class="stat-number">{inProgressCount}</div>
          <div class="stat-label">In Progress</div>
        </div>
        <div
          class={`stat-card completed ${statusFilter === 'completed' ? 'active' : ''}`}
          onClick={() => onSelectStatFilter('completed')}
        >
          <div class="stat-number">{completedCount}</div>
          <div class="stat-label">Completed</div>
        </div>
      </section>
    </>
  );
}
