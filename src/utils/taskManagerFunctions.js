import { ref } from 'vue';

export const statuses = ['FAZER', 'FAZENDO', 'FEITO'];
export const newTaskName = ref('');
export const tasks = ref(JSON.parse(localStorage.getItem('tasks') || '[]'));

export function addTask() {
  const task = {
    id: Date.now(),
    name: newTaskName.value,
    status: 'FAZER',
    date: new Date().toLocaleDateString(),
  };
  tasks.value.push(task);
  saveTasks();
  newTaskName.value = '';
}

export function tasksByStatus(status) {
  return tasks.value.filter(task => task.status === status);
}

export function nextStatus(currentStatus) {
  const index = statuses.indexOf(currentStatus);
  return statuses[index + 1] || currentStatus;
}

export function previousStatus(currentStatus) {
  const index = statuses.indexOf(currentStatus);
  return statuses[index - 1] || currentStatus;
}

export function moveTask(task, newStatus) {
  task.status = newStatus;
  task.date = new Date().toLocaleDateString();
  saveTasks();
}

export function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks.value));
}