import axios from "axios"

const taskApi = axios.create({
    baseURL: "http://127.0.0.1:8000/api/v1/tasks/"
})

export const getTasks = () => taskApi.get("/")
export const createTask = (data) => taskApi.post("/", data)
export const deleteTask = (id) => taskApi.delete(`/${id}/`)
export const updateTask = (id, data) => taskApi.put(`/${id}/`, data)
export const getTask = (id) => taskApi.get(`/${id}/`)