<template>
  <form @submit.prevent="handleSubmit">
    <input
      v-model="newTask.title"
      placeholder="I need to ..."
      class="border p-2 rounded"
    />
      <USelect
      v-model="newTask.priority"
      :items="priorities"
      placeholder="Select priority"
    />
    <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">
      Add Task
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { NewTask } from '~/types/task'


const store = TaskStore()
const priorities = ['low', 'medium', 'high']

const newTask = ref<NewTask>({
    title: '',
    priority: 'medium',
    done: false,

})

function handleSubmit() {

  if (!newTask.value.title.trim()) return

  store.addTask({ ...newTask.value })

  newTask.value = { title: '', priority: 'medium', done: false }
}

</script>
