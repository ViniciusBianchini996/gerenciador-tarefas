import React, { useState, createContext, useContext } from "react";
import "./App.css";

const TaskContext = createContext();

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("Todas");

  const addTask = (title) => {
    if (title.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), title, done: false }]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pendentes") return !task.done;
    if (filter === "Concluídas") return task.done;
    return true;
  });

  return (
    <TaskContext.Provider value={{ toggleTask }}>
      <div style={{ maxWidth: "500px", margin: "50px auto", textAlign: "center" }}>
        <h1>Gerenciador de Tarefas</h1>
        <AddTask addTask={addTask} />
        <FilterButtons setFilter={setFilter} />
        <ListaDeTarefas tasks={filteredTasks} />
      </div>
    </TaskContext.Provider>
  );
};

const AddTask = ({ addTask }) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    addTask(input);
    setInput("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Digite a tarefa"
        style={{ padding: "5px", width: "70%" }}
      />
      <button onClick={handleAdd} style={{ padding: "5px 10px", marginLeft: "5px" }}>
        Adicionar
      </button>
    </div>
  );
};

const FilterButtons = ({ setFilter }) => (
  <div style={{ marginBottom: "20px" }}>
    {["Todas", "Pendentes", "Concluídas"].map((f) => (
      <button
        key={f}
        onClick={() => setFilter(f)}
        style={{ marginRight: "5px", padding: "5px 10px" }}
      >
        {f}
      </button>
    ))}
  </div>
);

const ListaDeTarefas = ({ tasks }) => (
  <ul style={{ listStyle: "none", padding: 0 }}>
    {tasks.map((task) => (
      <Tarefa key={task.id} task={task} />
    ))}
  </ul>
);

const Tarefa = ({ task }) => {
  const { toggleTask } = useContext(TaskContext);

  return (
    <li style={{ marginBottom: "10px" }}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
        style={{ marginRight: "10px" }}
      />
      <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
        {task.title}
      </span>
    </li>
  );
};

export default App;
