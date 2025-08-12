export interface Task{
  id: number
  title: string
  priority: string 
  done: boolean
}

export interface NewTask {
  title: string
  priority: string
  done: boolean
}

export type Priority = 'low' | 'medium' | 'high'
export type PriorityFilter = 'all' | Priority
