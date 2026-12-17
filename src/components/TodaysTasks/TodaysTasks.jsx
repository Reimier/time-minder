import { useState } from 'react';
import './todaysTasks.css';

export default function TodaysTasks({ tasks, loading, error, onToggleTask, onDeleteTask }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    onDeleteTask(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <section className="todays-tasks">
      <h1 className="todays-title">Todays Task</h1>

      {error && <p className="tasks-status tasks-error">{error}</p>}
      {loading && <p className="tasks-status">Loading tasks...</p>}
      {!loading && !error && tasks.length === 0 && (
        <p className="tasks-status">No tasks yet. Create one on the right.</p>
      )}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? 'task-row done' : 'task-row'}>
            <label className="task-label">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={Boolean(task.completed)}
                onChange={() => onToggleTask(task.id)}
              />
              <span className="task-text">{task.title}</span>
            </label>
            <div>
            <button
              type="button"
              className="edit-btn"
              onClick={() => setPendingDelete({ id: task.id, title: task.title })}
            >
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button
              type="button"
              className="delete-btn"
              onClick={() => setPendingDelete({ id: task.id, title: task.title })}
            >
              <i className="fa-solid fa-trash"></i>
            </button>
            </div>
          </li>
        ))}
      </ul>

      {pendingDelete && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onClick={() => setPendingDelete(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-warning-icon" aria-hidden="true">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <h2 id="delete-modal-title" className="modal-title">
              Delete this task?
            </h2>
            <p className="modal-message">
              Item will be permanently removed.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn modal-cancel"
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="modal-btn modal-confirm"
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}