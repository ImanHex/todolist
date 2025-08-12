<template>
  <div class="grid gap-3">
    <!-- select priorities -->
    <div class="w-full flex justify-end">
      <USelect
        v-model="selected"
        :items="['all', 'high', 'medium', 'low']"
        class="w-28"
      />
    </div>
    <!-- card display -->
    <UCard
      v-for="task in pagedTasks"
      :key="task.id"
      class="flex items-center justify-between w-96 relative"
    >
      <div class="flex items-center gap-3">
        <UCheckbox
          color="primary"
          v-model="task.done"
          @change="taskDone(task.id)"
        />
        <span :class="task.done ? 'line-through opacity-60' : ''">
          {{ task.title }}
        </span>
        <span
          :class="[
            'px-2 py-1 rounded-full text-xs font-semibold',
            task.priority === 'high'
              ? 'bg-red-200 text-red-800'
              : task.priority === 'medium'
              ? 'bg-yellow-200 text-yellow-800'
              : 'bg-blue-200 text-blue-800',
          ]"
        >
          {{ task.priority }}
        </span>

        <!-- delete task btn -->
        <UButton
          class="absolute right-2"
          variant="outline"
          size="xs"
          color="error"
          @click="deleteTask(task.id)"
        >
          Delete
        </UButton>
      </div>
    </UCard>
  </div>
  <!-- <p>{{ filtered.length }}</p> -->
  <UPagination
    v-model:page="page"
    :items-per-page="5"
    :total="total"
    :sibling-count="1"
  />
</template>


<script setup lang="ts">

import type { Priority, PriorityFilter } from "~/types/task";

const selected = ref<PriorityFilter>("all");
const taskStore = TaskStore();
await taskStore.getTask();

const { tasks } = storeToRefs(taskStore);

const page = ref(1);
const pageSize = ref(5);

//filter prorities 
const filtered = computed(() =>
  selected.value === "all"
    ? tasks.value
    : taskStore.filterByPriority(selected.value as Priority)
);

//pagination
const total = computed(() => filtered.value.length);

const startIndex = computed(() => (page.value - 1) * pageSize.value);
const endIndex = computed(() =>
  Math.min(startIndex.value + pageSize.value, total.value)
);
const pagedTasks = computed(() =>
  [...filtered.value].reverse().slice(startIndex.value, endIndex.value)
);

watch([total, pageSize], () => {
  const maxPage = Math.max(1, Math.ceil(total.value / pageSize.value));
  if (page.value > maxPage) page.value = 1;
});

watch(
  () => tasks.value.length,
  () => {
    page.value = 1;
  }
);

const deleteTask = async (id: number) => {
  await taskStore.deleteTask(id);
};

const taskDone = async (id: number) => {
  await taskStore.updateTaskDone(id);
};
</script>
