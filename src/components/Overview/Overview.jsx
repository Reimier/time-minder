import { useEffect, useState } from 'react';
import SummaryPanel from '../SummaryPanel/SummaryPanel';
import TodaysTasks from '../TodaysTasks/TodaysTasks';
import CreateTaskForm from '../CreateTaskForm/CreateTaskForm';
import { createTask, deleteTask, subscribeToTasks, updateTask, toggleTaskCompleted } from '../../services/tasksDb';
import './overview.css';

export default function Overview() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToTasks(
      (loadedTasks) => {
        setTasks(loadedTasks);
        setLoading(false);
        setError('');
      },
      () => {
        setError('Could not load tasks from Firebase.');
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const toggleTask = async (id) => {
    const target = tasks.find((task) => task.id === id);
    if (!target) return;

    try {
      await toggleTaskCompleted(id, Boolean(target.completed));
    } catch {
      setError('Could not update task status.');
    }
  };

  const addTask = async (taskData) => {
    await createTask(taskData);
  };
  
  const handleUpdateTask = async (id, updatedData) => {
  try {
    await updateTask(id, updatedData);
  } catch {
    setError('Could not update task.');
  }
};

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
    } catch {
      setError('Could not delete task.');
    }
  };

  return (
    <main className="overview-layout">
      <SummaryPanel tasks={tasks} />
      <TodaysTasks
        tasks={tasks}
        loading={loading}
        error={error}
        onToggleTask={toggleTask}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
      />
      <CreateTaskForm onCreateTask={addTask} />
    </main>
  );
}
