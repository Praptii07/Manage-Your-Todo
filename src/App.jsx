import { useState } from 'react'
import {TodoProvider} from "./Contexts/index.js";
import {TodoForm, TodoItem} from "./Components/index.js";
import {useEffect} from "react";
function App() {
    const [todos,setTodos]=useState([]);
    const addTodo=(todo)=>{
        setTodos((prev)=>[{id: Date.now(), ...todo},...prev]);
    }

    const updatedTodo=(id,todo)=>{
        setTodos((prev)=>prev.map((prevTodo)=>(prevTodo.id===id ? todo : prevTodo)));
    }
    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    const toggleCompleted=(id)=>{
        setTodos((prev)=>prev.map((prevTodo)=> prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed}: prevTodo))
    }
    // Load todos only once on mount
    useEffect(() => {
        const todos = JSON.parse(localStorage.getItem("todos"))
        if (todos && todos.length > 0) {
            setTodos(todos)
        }
    }, [])

  return (
      <TodoProvider value={{ todos, addTodo, updatedTodo, deleteTodo, toggleCompleted }}>
          <div className="bg-dark min-vh-100 py-4">
              <div className="container">
                  <div
                      className="card shadow rounded text-white mx-auto"
                      style={{ maxWidth: "720px", backgroundColor: "#172842" }}
                  >
                      <div className="card-body px-4 py-3">
                          <h1 className="h3 fw-bold text-center mb-4 mt-2">Manage Your Todos</h1>

                          <div className="mb-3">
                              <TodoForm />
                          </div>

                          <div className="d-flex flex-wrap gap-3">
                              {todos.map((todo) => (
                                  <div key={todo.id} className="w-100">
                                      <TodoItem todo={todo} />
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </TodoProvider>
  )
}

export default App
