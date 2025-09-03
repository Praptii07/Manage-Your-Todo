import {useContext, useState} from "react";
import {useTodo} from "../contexts/index.js";

function TodoItem({ todo }) {

    const [isTodoEditable,setIsTodoEditable]=useState(false);
    const [todoMsg,setTodoMsg]=useState(todo.todo);
    const {updatedTodo,deleteTodo,toggleCompleted}=useTodo();
    const editTodo=()=>{
        updatedTodo(todo.id,{...todo,todo:todoMsg});
        setIsTodoEditable(false);
    }
    const toggleComplete=()=>{
        toggleCompleted(todo.id);
    }
    return (
        <div
            className={`d-flex align-items-center border rounded p-2 gap-2 shadow-sm text-black ${
                todo.completed ? "bg-success-subtle" : "bg-secondary-subtle"
            }`}
        >
            {/* Checkbox */}
            <input
                type="checkbox"
                className="form-check-input me-2"
                checked={todo.completed}
                onChange={toggleComplete}
            />

            {/* Editable text field */}
            <input
                type="text"
                className={`form-control border-0 ${
                    isTodoEditable ? "border p-1" : ""
                } ${todo.completed ? "text-decoration-line-through" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />

            {/* Edit / Save button */}
            <button
                className="btn btn-light btn-sm border d-flex justify-content-center align-items-center"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>

            {/* Delete button */}
            <button
                className="btn btn-light btn-sm border d-flex justify-content-center align-items-center ms-2"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
    );
}

export default TodoItem;
