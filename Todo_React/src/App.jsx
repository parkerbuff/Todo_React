import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"
import { useState } from 'react' 

function App() {

  const [tasks, setTasks] = useState([]);

  const [currentTab, setTab] = useState('All');

  function AddTask(newTask) {
    const newTaskList = [...tasks, {id: crypto.randomUUID(), task: newTask, complete: false}];
    setTasks(newTaskList);
  }

  function CompleteTask(id) {
    const newTaskList = tasks.map((task) => (
      task.id === id ? {...task, complete: true} : task));
    setTasks(newTaskList);
  }

  function DeleteTask(id) {
    const newTaskList = tasks.filter(task => {
      return task.id !== id;
    });
    setTasks(newTaskList);
  }

  return (
    <>
      <Header tasks={tasks}></Header>
      <Tabs currentTab={currentTab} setTab={setTab} tasks={tasks}></Tabs>
      <TodoInput AddTask={AddTask}></TodoInput>
      <TodoList DeleteTask={DeleteTask} CompleteTask={CompleteTask} tasks={tasks} currentTab={currentTab}></TodoList>
    </>
  )
}

export default App
