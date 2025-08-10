<template>
  <div>
    <h1>Task List</h1>
    <div
      v-for="task in taskStore.tasks"
      :key="task.id"
      class="flex items-center gap-2 mb-1"
    >
      <UCheckbox
        color="primary"
        v-model="task.done"
        @change="taskDone(task.id)"
      />
      <span :class="task.done ? 'line-through opacity-60' : ''">
        {{ task.title }}
      </span>
      <UButton
        variant="soft"
        size="xs"
        @click="deleteTask(task.id)"
      >
        Delete
      </UButton>
    </div>
  </div>
</template>

<script setup lang="ts">

const taskStore = TaskStore();
await taskStore.getTask();

const deleteTask = async (id: number) => {
  await taskStore.deleteTask(id);
};

const taskDone = async (id: number) => {
  await taskStore.updateTaskDone(id);
};
</script>
