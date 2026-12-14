import './todaysTasks.css';

export default function TodaysTasks({ tasks, loading, error, onToggleTask, onDeleteTask }) {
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
              <button
              type="button"
              className="delete-btn"
              onClick={() => onDeleteTask(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              <i className="fa-solid fa-trash"></i>
            </button>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}