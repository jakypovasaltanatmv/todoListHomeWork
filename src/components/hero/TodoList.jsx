import React, { useEffect, useState } from "react";
import "././TodoList.scss";
import { FaPlus } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (localStorage.getItem("localTasks")) {
      const storedList = JSON.parse(localStorage.getItem("localTasks"));
      setTasks(storedList);
    }
  }, []);

  function addTask(text) {
    if (text) {
      const newTask = {
        id: new Date().getTime().toString(),
        text,
      };
      setTasks([...tasks, newTask]);
      localStorage.setItem("localTasks", JSON.stringify([...tasks, newTask]));
      setText("");
    }
  }

  function deleteTask(task) {
    const deleted = tasks.filter((t) => t.id !== task.id);
    setTasks(deleted);
    localStorage.setItem("localTasks", JSON.stringify(deleted));
  }

  return (
    <div id="todo-app">
      <div className="container">
        <div className="todo-app">
          <h1>To-Do App</h1>
          <form action="" className="input-area">
            <input
              type="text"
              name=""
              id="task-input"
              placeholder="Add a new task... "
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              type="submit"
              id="add-task-btn"
              onClick={() => addTask(text)}
            >
              <FaPlus />
            </button>
          </form>
          <div className="todos-container">
            <ul id="task-list">
              {tasks.map((task) => (
                <div className="task-button ">
                  <p>{task.text}</p>
                  <div>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task)}
                    >
                      <RiDeleteBin5Line />
                    </button>
                  </div>
                </div>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoList;
