import { useRef, useState } from 'react';
import './createTaskForm.css';

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function CreateTaskForm({ onCreateTask }) {
  const [deadline, setDeadline] = useState('2024-04-22T14:06');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Habit');
  const [linkedHabit, setLinkedHabit] = useState('');
  const [repeatDays, setRepeatDays] = useState([]);
  const [until, setUntil] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const deadlineRef = useRef(null);

  const openCalendar = () => {
    deadlineRef.current?.focus();
    deadlineRef.current?.showPicker?.();
  };

  const toggleDay = (day) => {
    setRepeatDays((prev) =>
      prev.includes(day) ? prev.filter((item) => item !== day) : [...prev, day]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || saving) return;

    setSaving(true);
    setFormError('');
    try {
      await onCreateTask({
        deadline,
        title,
        description,
        type,
        linkedHabit,
        repeatDays,
        until,
      });
      setTitle('');
      setDescription('');
      setLinkedHabit('');
      setRepeatDays([]);
      setUntil('');
    } catch {
      setFormError('Could not save task. Check Firebase rules.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <aside className="create-task-wrapper">
      <form className="create-task-card" onSubmit={handleSubmit}>
        <div className="field">
          <label>
            Deadline <span className="required">*</span>
          </label>
          <div className="deadline-box">
            <button
              type="button"
              className="calendar-btn"
              onClick={openCalendar}
              aria-label="Open deadline calendar"
            >
              <i className="fa-regular fa-calendar"></i>
            </button>
            <input
              ref={deadlineRef}
              type="datetime-local"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
            {deadline && (
              <button
                type="button"
                className="clear-btn"
                onClick={() => setDeadline('')}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>
        </div>

        <div className="field">
          <label>
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            className="text-input"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <label>
            Description <span className="required">*</span>
          </label>
          <textarea
            className="textarea-input"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="field">
          <label>
            Type <span className="required">*</span>
          </label>
          <select
            className="select-input"
            value={type}
            onChange={(e) => setType(e.target.value)}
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
            value={linkedHabit}
            onChange={(e) => setLinkedHabit(e.target.value)}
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
                  checked={repeatDays.includes(day)}
                  onChange={() => toggleDay(day)}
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
            value={until}
            onChange={(e) => setUntil(e.target.value)}
          />
        </div>

        {formError && <p className="form-error">{formError}</p>}

        <button type="submit" className="submit-btn" disabled={saving}>
          {saving ? 'Saving...' : 'Create Task'}
        </button>
      </form>
    </aside>
  );
}
