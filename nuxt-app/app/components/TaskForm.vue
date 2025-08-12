<template>
  <UForm :state="newTask" class="flex gap-2 bg-white shadow-sm p-4 rounded-md justify-center items-center" @submit="handleSubmit"  >
    <UInput v-model="newTask.title" placeholder="I need to do..." />
    <USelect
      v-model="newTask.priority"
      :items="priorities"
      placeholder="priority"
    />
    <UButton type="submit"> Submit </UButton>
  </UForm>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { NewTask } from '~/types/task'

const store = TaskStore()
const priorities = ['low', 'medium', 'high']

const newTask = ref<NewTask>({
    title: '',
    priority: '',
    done: false,

})


async function handleSubmit() {

  try{

    if (!newTask.value.title.trim()) return

    if(!newTask.value.priority){
      newTask.value.priority = 'medium'
    }

    await store.addTask({ ...newTask.value })

    newTask.value = { title: '', priority: '', done: false }

  }catch{
    console.log("cant add new task")
  }

}
</script>
