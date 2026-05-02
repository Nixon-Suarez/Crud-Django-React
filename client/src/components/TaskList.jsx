import { useState, useEffect } from "react"
import { getTasks } from "../api/tasks.api"
import { TaskCard } from "./TaskCard"

export function TaskList() {
    const [tasks, setTasks] = useState([])

    useEffect(() => { // se ejecuta cuando el componente se monta por primera vez
        async function fetchTasks() {
            const res = await getTasks()
            setTasks(res.data)
        }
        fetchTasks()
    }, [])

  return (
    <div className="grid grid-cols-3 gap-3">
        {tasks.map( tasks => (
            <TaskCard key={tasks.id} tasks={tasks}/>
        ))}
    </div>
  )
}