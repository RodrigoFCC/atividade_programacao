<template>
  <div id="app">
    <h1>TODO List</h1>
    <TaskManager />
  </div>
</template>

<script setup>
import TaskManager from './components/TaskManager.vue';
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>