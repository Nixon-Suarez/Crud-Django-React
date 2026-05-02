import { useEffect } from 'react'
import {useForm} from 'react-hook-form'
import { createTask, deleteTask, updateTask, getTask } from '../api/tasks.api'
import { useNavigate, useParams } from 'react-router-dom'

export function TaskFromPage() {
  const {
    register, 
    handleSubmit,
    setValue,
    formState:{errors}
  } = useForm()

  const navigate = useNavigate()
  const params = useParams()


  useEffect(() => {
    if (params.id) {
      async function fetchTask() {
          const {data: {title, description}} = await getTask(params.id)
          setValue("title", title)
          setValue("description", description)
      }
      fetchTask()
    }
    else {
      setValue("title", "")
      setValue("description", "")
    }
  }, [params.id])

  const onSubmit = handleSubmit(async (data) => { // handleSubmit es una función que se encarga de validar los datos del formulario y si son correctos, ejecuta la función que le pasamos como argumento (en este caso, una función que recibe los datos del formulario como argumento)
    if (params.id) {
      await updateTask(params.id, data)
    } else {
      await createTask(data)
    }
    navigate('/tasks')
  })

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input type="text" placeholder="title" name="title" id="title" {...register("title", {required: true})}/>
        {errors.title && <span>El título es requerido</span>}
        <textarea rows="3" placeholder="description" name="description" id="description" {...register("description", {required: true})}></textarea>
        {errors.description && <span>La descripción es requerida</span>}
        <button>Guardar</button>
      </form>
      {params.id && <button onClick={async () => {
        const accepted =  window.confirm("¿Estás seguro de eliminar esta tarea?")
        if (accepted){
          await deleteTask(params.id)
          navigate("/tasks")
        }
      }}>Eliminar</button>} {/* Si params.id existe, muestra el botón de eliminar */}
    </div>
  )
}