import { defineStore } from 'pinia'
import { useTaskApi } from '../../composable/useTaskApi'
import type { NewTask, Priority, Task } from '../types/task'

export const TaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[],
    Loading: false,
  }),

  actions: {
    // get tasks
    async getTask() {
      this.Loading = true
      try {
        const api = useTaskApi()
        this.tasks = await api.list()
      } finally {
        this.Loading = false
      }
    },

    // add task
    async addTask(input: NewTask) {
      const api = useTaskApi()
      const newTask = await api.create(input)
      this.tasks.push(newTask)
    },

    // delete task
    async deleteTask(id: number) {
      const api = useTaskApi()
      await api.remove(id)
      this.tasks = this.tasks.filter((task) => task.id !== id)
    },

    // update task done
    async updateTaskDone(id: number) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return
      const api = useTaskApi()
      const updated = await api.updateDone(id, task.done)
      task.done = updated.done
    },
    filterByPriority(priority: Priority) {
      return this.tasks.filter(t => t.priority === priority)
    }
  },
  
})
