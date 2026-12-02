import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header.jsx';
import Controls from './components/Controls.jsx';
import TaskGrid from './components/TaskGrid.jsx';
import TaskModal from './components/TaskModal.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  // Task Data State
  const [tasks, setTasks] = useState([]);

  // Loading & Error States for EVERY API interaction
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Filter & Search State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Toast Notifications State
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // 1. READ (Fetch Tasks from MongoDB via Express API)
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (priorityFilter !== 'all') params.append('priority', priorityFilter);
      if (search.trim()) params.append('search', search.trim());

      const response = await fetch(`/api/tasks?${params.toString()}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `API Error (${response.status})`);
      }

      setTasks(result.data || []);
    } catch (err) {
      console.error('Fetch Error:', err);
      setError(`Failed to fetch tasks from MongoDB backend: ${err.message}`);
      addToast(`Fetch Error: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter, search]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // 2. CREATE & UPDATE (Save Task to MongoDB)
  const handleSaveTask = async (taskData) => {
    setIsSaving(true);
    setError(null);

    try {
      const isEdit = !!taskData.id;
      const url = isEdit ? `/api/tasks/${taskData.id}` : '/api/tasks';
      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Save Error (${response.status})`);
      }

      addToast(
        result.message || (isEdit ? 'Task updated in MongoDB!' : 'Task created in MongoDB!'),
        'success'
      );
      setIsModalOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      console.error('Save Error:', err);
      setError(`Failed to save task to MongoDB: ${err.message}`);
      addToast(`Save Error: ${err.message}`, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // 3. TOGGLE STATUS (Update Task Status in MongoDB)
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    setUpdatingId(task.id);
    setError(null);

    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Update Error (${response.status})`);
      }

      addToast(`Task marked as ${newStatus} in MongoDB.`, 'success');
      fetchTasks();
    } catch (err) {
      console.error('Status Update Error:', err);
      setError(`Failed to update task status: ${err.message}`);
      addToast(`Update Error: ${err.message}`, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  // 4. DELETE (Remove Task from MongoDB)
  const handleDeleteTask = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this task from MongoDB?`)) return;

    setDeletingId(id);
    setError(null);

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || `Delete Error (${response.status})`);
      }

      addToast('Task deleted from MongoDB.', 'success');
      fetchTasks();
    } catch (err) {
      console.error('Delete Error:', err);
      setError(`Failed to delete task from MongoDB: ${err.message}`);
      addToast(`Delete Error: ${err.message}`, 'error');
    } finally {
      setDeletingId(null);
    }
  };

  // 5. TEST GLOBAL ERROR HANDLER MIDDLEWARE (GET /api/trigger-error)
  const handleTriggerErrorTest = async () => {
    try {
      addToast('Sending request to /api/trigger-error...', 'info');
      const response = await fetch('/api/trigger-error');
      const result = await response.json();

      if (response.status === 500 && result.error) {
        setError(`🔥 Express Global Error Middleware Caught Error: "${result.message}" (HTTP 500)`);
        addToast(`Global Error Handler triggered (HTTP 500)`, 'error');
      } else {
        addToast(`Response status: ${response.status}`, 'info');
      }
    } catch (err) {
      setError(`Network error calling /api/trigger-error: ${err.message}`);
      addToast(`Error: ${err.message}`, 'error');
    }
  };

  // Helper Modals
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setPriorityFilter('all');
  };

  return (
    <div>
      <Header
        tasks={tasks}
        statusFilter={statusFilter}
        onSelectStatFilter={(status) => setStatusFilter(status)}
        onOpenCreateModal={handleOpenCreateModal}
      />

      <main class="main-container">
        {/* Dismissible API Error Alert Banner */}
        <ErrorBanner
          error={error}
          onDismiss={() => setError(null)}
          onRetry={fetchTasks}
        />

        {/* Filter and Search Control Bar */}
        <Controls
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          onResetFilters={handleResetFilters}
        />

        {/* Dynamic Task Grid with Skeletons & Action Loading */}
        <TaskGrid
          tasks={tasks}
          loading={loading}
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onToggleStatus={handleToggleStatus}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteTask}
          updatingId={updatingId}
          deletingId={deletingId}
          onOpenCreateModal={handleOpenCreateModal}
        />

      </main>

      {/* Task Create/Edit Modal Dialog */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        isSaving={isSaving}
      />

      {/* Floating Toast Notification Container */}
      <Toast toasts={toasts} />
    </div>
  );
}
