import { useDispatch, useSelector } from "@/libs/react-redux";
import { ADD_TODO, DELETE_TODO, EDIT_TODO } from "@/store/constants";
import { useRef } from "react";

const TodoApp = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state);
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = inputRef.current.value.trim();
    if (value === "") {
      alert("Please enter a todo item");
      return;
    }

    dispatch({
      type: ADD_TODO,
      payload: {
        id: Date.now(),
        text: value,
      },
    });
    inputRef.current.value = "";
  };

  const handleEdit = (todo) => {
    const newText = prompt("Edit your todo:", todo.text);

    if (newText === null) return;
    const trimmed = newText.trim();
    if (!trimmed) return;

    dispatch({
      type: EDIT_TODO,
      payload: {
        id: todo.id,
        newText: trimmed,
      },
    });
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this todo?")) {
      dispatch({
        type: DELETE_TODO,
        payload: id,
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-0.5">
      <h1>Todo App</h1>
      <form onSubmit={handleSubmit} action="">
        <input
          ref={inputRef}
          type="text"
          className="border-2 p-2"
          placeholder="Please enter a todo item"
        />
        <button className="border-2 m-2 pt-1 pb-1 pl-1.5 pr-1.5 " type="submit">
          Add Todo
        </button>
      </form>
      {todos.length === 0 ? (
        <p>The todo list is empty.</p>
      ) : (
        <ul>
          {todos.map((todo) => {
            return (
              <li key={todo.id} className="flex gap-2">
                <span className="p-1">{todo.text}</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="border-2 p-1"
                    onClick={() => handleEdit(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="border-2 p-1"
                    onClick={() => handleDelete(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
export default TodoApp;
