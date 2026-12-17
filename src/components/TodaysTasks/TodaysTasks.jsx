import { useState } from 'react';
import './todaysTasks.css';

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function TodaysTasks({ tasks, loading, error, onToggleTask, onUpdateTask, onDeleteTask }) {
  const [pendingDelete, setPendingDelete] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    deadline: '',
    type: 'Habit',
    linkedHabit: '',
    repeatDays: [],
    until: '',
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const openEditModal = (task) => {
    setEditingTask(task);
    setEditForm({
      title: task.title ?? '',
      description: task.description ?? '',
      deadline: task.deadline ?? '',
      type: task.type ?? 'Habit',
      linkedHabit: task.linkedHabit ?? '',
      repeatDays: Array.isArray(task.repeatDays) ? task.repeatDays : [],
      until: task.until ?? '',
    });
  };

  const toggleEditDay = (day) => {
    setEditForm((prev) => ({
      ...prev,
      repeatDays: prev.repeatDays.includes(day)
        ? prev.repeatDays.filter((item) => item !== day)
        : [...prev.repeatDays, day],
    }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingTask || !editForm.title.trim() || savingEdit) return;
    if (typeof onUpdateTask !== 'function') {
      console.error('onUpdateTask prop is missing on TodaysTasks');
      return;
    }

    setSavingEdit(true);
    try {
      await onUpdateTask(editingTask.id, {
        ...editForm,
        title: editForm.title.trim(),
      });
      setEditingTask(null);
    } catch (err) {
      console.error('Failed to update task:', err);
    } finally {
      setSavingEdit(false);
    }
  };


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
                aria-label={`Edit ${task.title}`}
                onClick={() => openEditModal(task)}
              >
                <i className="fa-solid fa-pen-to-square"></i>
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

      {editingTask && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-modal-title"
          onClick={() => setEditingTask(null)}
        >
          <form
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveEdit}
          >
            <h2 id="edit-modal-title" className="modal-title">
              Edit task
            </h2>

            <div className="field">
              <label>Title</label>
              <input
                type="text"
                className="text-input"
                required
                value={editForm.title}
                onChange={(e) => setEditForm((prev) => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div className="field">
              <label>Description</label>
              <textarea
                className="textarea-input"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, description: e.target.value }))
                }
              />
            </div>

            <div className="field">
              <label>Deadline</label>
              <input
                type="datetime-local"
                className="text-input"
                value={editForm.deadline}
                onChange={(e) => setEditForm((prev) => ({ ...prev, deadline: e.target.value }))}
              />
            </div>

            <div className="field">
              <label>Type</label>
              <select
                className="select-input"
                value={editForm.type}
                onChange={(e) => setEditForm((prev) => ({ ...prev, type: e.target.value }))}
              >
                <option value="Habit">Habit</option>
                <option value="Task">Task</option>
                <option value="Reminder">Reminder</option>
              </select>
            </div>

            <div className="field">
              <label>Link a Habit</label>
              <select
                className="select-input"
                value={editForm.linkedHabit}
                onChange={(e) =>
                  setEditForm((prev) => ({ ...prev, linkedHabit: e.target.value }))
                }
              >
                <option value=""></option>
                <option value="Meditation">Meditation</option>
                <option value="Daily Exercise">Daily Exercise</option>
                <option value="Food">Food</option>
              </select>
            </div>

            <div className="field">
              <label>Repeat Every</label>
              <div className="days-row">
                {DAYS.map((day) => (
                  <label key={day} className="day-item">
                    <input
                      type="checkbox"
                      checked={editForm.repeatDays.includes(day)}
                      onChange={() => toggleEditDay(day)}
                    />
                    <span>{day}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Until</label>
              <input
                type="date"
                className="text-input"
                value={editForm.until}
                onChange={(e) => setEditForm((prev) => ({ ...prev, until: e.target.value }))}
              />
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="modal-btn modal-cancel"
                onClick={() => setEditingTask(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="modal-btn modal-confirm-edit"
                disabled={savingEdit}
              >
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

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