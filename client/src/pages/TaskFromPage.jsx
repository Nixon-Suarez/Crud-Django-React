import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { createTask, deleteTask, updateTask, getTask } from '../api/tasks.api'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-hot-toast'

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
      toast.success("Tarea actualizada con éxito", {
        position: "bottom-right",
        style: {
          background: "#101010",
          color: "#fff"
        }
      }) // Muestra un mensaje de éxito al actualizar una tarea
    } else {
      await createTask(data)
      toast.success("Tarea creada con éxito", {
        position: "bottom-right",
        style: {
          background: "#101010",
          color: "#fff"
        }
      }) // Muestra un mensaje de éxito al crear una tarea
    }
    navigate('/tasks')
  })

  return (
    <div className='max-w-xl mx-auto'>
      <form onSubmit={onSubmit}>
        <input className='bg-zinc-700 p-3 rounded-lg block w-full mb-4' type="text" placeholder="title" name="title" id="title" {...register("title", {required: true})}/>
        {errors.title && <span>El título es requerido</span>}
        <textarea className='bg-zinc-700 p-3 rounded-lg block w-full mb-4' rows="3" placeholder="description" name="description" id="description" {...register("description", {required: true})}></textarea>
        {errors.description && <span>La descripción es requerida</span>}
        <button className='bg-indigo-500 p-3 rounded-lg block w-full hover:cursor-pointer mt-3'>Guardar</button>
      </form>
      {params.id && (
        <div className='flex justify-end'>
          <button className='bg-red-500 p-3 rounded-lg text-sm hover:cursor-pointer w-48 mt-3' 
            onClick={async () => {
              const accepted =  window.confirm("¿Estás seguro de eliminar esta tarea?")
              if (accepted){
                await deleteTask(params.id)
                  toast.success("Tarea eliminada con éxito", {
                    position: "bottom-right",
                    style: {
                      background: "#101010",
                      color: "#fff"
                    }
                  }) // Muestra un mensaje de éxito al eliminar una tarea
                navigate("/tasks")
              }
            }}
          >Eliminar</button>
        </div>
      )}
    </div>
  )
}