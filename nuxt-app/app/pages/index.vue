<template>
  <div class="min-h-screen">
    <header class="p-5 bg-green-100">
      <AppHeader />
      <div class="mt-4 flex justify-center">
        <TaskForm />
      </div>
    </header>
    <div
      class="p-5 flex flex-col justify-center items-center gap-3 bg-gray-50"
    >
      <TaskList />
    </div>
  </div>
</template>
