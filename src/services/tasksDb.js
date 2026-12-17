import { onValue, push, ref, remove, update } from 'firebase/database';
import { db } from '../firebase-config';

const tasksRef = ref(db, 'tasks');

/** Listen for live changes to tasks in Firebase Realtime Database. */
export function subscribeToTasks(onData, onError) {
  return onValue(
    tasksRef,
    (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        onData([]);
        return;
      }

      const taskList = Object.entries(data).map(([id, task]) => ({
        id,
        ...task,
      }));
      onData(taskList);
    },
    (error) => {
      onError?.(error);
    }
  );
}

/** Add a new task to Firebase Realtime Database. */
export async function createTask(taskData) {
  const title = taskData.title?.trim();
  if (!title) {
    throw new Error('Task title is required.');
  }

  await push(tasksRef, {
    title,
    description: taskData.description?.trim() || '',
    deadline: taskData.deadline || '',
    type: taskData.type || 'Habit',
    linkedHabit: taskData.linkedHabit || '',
    repeatDays: Array.isArray(taskData.repeatDays) ? taskData.repeatDays : [],
    until: taskData.until || '',
    completed: false,
    createdAt: Date.now(),
  });
}

/** Toggle a task's completed status in Firebase Realtime Database. */
export async function toggleTaskCompleted(taskId, currentCompleted) {
  if (!taskId) return;
  await update(ref(db, `tasks/${taskId}`), {
    completed: !currentCompleted,
  });
}

export async function updateTask(id, updatedFields) {
  const taskRef = doc(db, 'tasks', id); // adjust collection name if different
  await updateDoc(taskRef, updatedFields);
}

export async function deleteTask(id) {
  await remove(ref(db, `tasks/${id}`)); // match your existing path ("tasks")
}
