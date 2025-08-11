<template>
  <UForm :state="newTask"  class="p-3 flex gap-2" @submit="handleSubmit">
    <UInput v-model="newTask.title"  placeholder="I need to do..."/>
     <USelect
      v-model="newTask.priority"
      :items="priorities"
      placeholder="priority"
    />
    <UButton type="submit">
      Submit
    </UButton>
  </UForm>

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

async function handleSubmit() {

  if (!newTask.value.title.trim()) return
  await store.addTask({ ...newTask.value }) 
  newTask.value = { title: '', priority: 'medium', done: false }
}

</script>
