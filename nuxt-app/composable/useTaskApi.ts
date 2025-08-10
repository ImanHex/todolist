import { ofetch } from 'ofetch'
import type { NewTask, Task } from '../app/types/task'



const BASE_URL = 'http://localhost:3001'

export const useTaskApi = () => {
  const api = ofetch.create({ baseURL: BASE_URL })

  return {
    list: () => api<Task[]>('/tasks'),
    create: (body: NewTask) => api<Task>('/tasks', { method: 'POST', body }),
    remove: (id: number) => api<void>(`/tasks/${id}`, { method: 'DELETE' }),
    updateDone: (id: number, done: boolean) =>
      api<Task>(`/tasks/${id}`, { method: 'PATCH', body: { done } }),
  }
}
