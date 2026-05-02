import { useNavigate } from 'react-router-dom'

export function TaskCard({tasks}) {

  const navigate = useNavigate()

  return (
    <div key={tasks.id}>
        <hr />
        <h1>{tasks.title}</h1>
        <p>{tasks.description}</p>
        <button onClick={() => navigate("/tasks/" + tasks.id)}>Editar</button>
    </div>
  )
}