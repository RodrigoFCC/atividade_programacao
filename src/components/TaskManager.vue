<template>
  <div class="task-manager">
    <form @submit.prevent="addTask">
      <input v-model="newTaskName" placeholder="Insira sua tarefa" required />
      <button type="submit">Adicionar Tarefa</button>
    </form>

    <div class="task-columns">
      <div class="column" v-for="status in statuses" :key="status">
        <h2>{{ status }}</h2>
        <ul>
          <li v-for="task in tasksByStatus(status)" :key="task.id">
            <span>{{ task.name }}</span>
            <span>{{ task.date }}</span>
            <div>
              <button v-if="status !== 'FAZER'" :data-destination="previousStatus(status)" @click="moveTask(task, previousStatus(status))">
                Voltar para {{ previousStatus(status) }}
              </button>
              <button v-if="status !== 'FEITO'" :data-destination="nextStatus(status)" @click="moveTask(task, nextStatus(status))">
                Mover para {{ nextStatus(status) }}
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { statuses, newTaskName, tasks, addTask, tasksByStatus, nextStatus, previousStatus, moveTask } from '../utils/taskManagerFunctions';
import '../styles/taskManager.css';
</script>

<style scoped>
/* Removendo estilos inline, pois agora estão em um arquivo separado */
</style>