import { createContext, type ReactNode, useContext, useEffect, useState } from "react"
import type { Task } from "../Entities/Task"
import { tasksService } from "../services/api"

export interface TasksContextData {
  tasks: Task[]
  createTask: (attributes: Omit<Task, "id">) => Promise<Task>
  updateTask: (id: number, attributes: Partial<Omit<Task, "id">>) => Promise<void>
  deleteTask: (id: number) => Promise<void>
}

export const TasksContext = createContext<TasksContextData>({} as TasksContextData)

interface TasksContextProviderProps {
  children: ReactNode
}

export const TasksContextProvider: React.FC<TasksContextProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    tasksService.fetchTasks().then((data) => setTasks(data))
  }, [])

  const createTask = async (attributes: Omit<Task, "id">) => {
    const newTask = await tasksService.save(attributes)
    setTasks((currentState) => [...currentState, newTask])
    return newTask
  }

  const updateTask = async (id: number, attributes: Partial<Omit<Task, "id">>) => {
    await tasksService.update(id, attributes)
    setTasks((currentState) => {
      const updatedTasks = [...currentState]
      const taskIndex = updatedTasks.findIndex((task) => task.id === id)
      Object.assign(updatedTasks[taskIndex], attributes)
      return updatedTasks
    })
  }

  const deleteTask = async (id: number) => {
    await tasksService.delete(id)
    setTasks((currentState) => currentState.filter((task) => task.id !== id))
  }

  return (
    <TasksContext.Provider value={{ tasks, createTask, updateTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  )
}

export const useTasks = () => {
  return useContext(TasksContext)
}
