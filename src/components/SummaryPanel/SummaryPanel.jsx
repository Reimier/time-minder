import './summaryPanel.css';

export default function SummaryPanel({ tasks = [] }) {
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((task) => Boolean(task.completed)).length;
  const completionPercent =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  return (
    <aside className="summary-panel">
      <div className="hero-card">
        <div className="hero-greeting">
          <i class="fa-solid fa-cloud-sun hero-icon"></i>
          <p className="hero-text">
            Good morning, User! Rise and shine, ready to tackle the day ahead with enthusiasm and positivity?
          </p>
        </div>

        <div className="hero-bottom">
          <div className="hero-percent">
            {completionPercent}<span>%</span>
          </div>

          <div className="completed-card">
            <span className="completed-label">TASK COMPLETED</span>
            <strong className="completed-count">{completedCount}/{totalTasks}</strong>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${completionPercent}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-pink">
          <span>PAST DUES</span>
          <strong>0</strong>
        </div>

        <div className="stat-card stat-purple">
          <span>TODAY</span>
          <strong>{totalTasks}</strong>
        </div>

        <div className="stat-card stat-amber">
          <span>INCOMING</span>
          <strong>0</strong>
        </div>

        <div className="stat-card stat-empty">
          <span>ENDING TODAY</span>
          <strong>0</strong>
        </div>
      </div>
    </aside>
  );
}
