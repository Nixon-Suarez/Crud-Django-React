import { Link } from 'react-router-dom';

export function Navigation() {
  return (
    <div className='flex justify-between py-3'>
        <Link to="/tasks">
          <h1 className='font-bold text-3xl mb-4'>Task</h1>
        </Link>
        <Link to="/newTask">
          <button className='bg-indigo-500 px-3 py-2 rounded-lg text-sm hover:cursor-pointer'>Crear Tarea</button>
        </Link>
    </div>
  )
}