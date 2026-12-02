import React from 'react';

export default function Controls({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  onResetFilters
}) {
  return (
    <section class="control-panel">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks by title or description..."
          autoComplete="off"
        />
      </div>

      <div class="filters-group">
        <div class="filter-control">
          <label htmlFor="statusFilterSelect">Status:</label>
          <select
            id="statusFilterSelect"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div class="filter-control">
          <label htmlFor="priorityFilterSelect">Priority:</label>
          <select
            id="priorityFilterSelect"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <button class="btn btn-outline-sm" onClick={onResetFilters}>
          Reset
        </button>
      </div>
    </section>
  );
}
