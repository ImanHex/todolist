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