import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"

function App() {
  const tasks = [
    {task: 'Create the Todo list', complete: true},
    {task: 'Freshen Up', complete: true},
    {task: 'Rebuild my website', complete: false},
    {task: 'Order Groceries', complete: true},
    {task: 'Finish Todo list', complete: false},
    {task: 'Pickup Groceries', complete: false}
  ]

  return (
    <>
      <Header tasks={tasks}></Header>
      <Tabs tasks={tasks}></Tabs>
      <TodoInput></TodoInput>
      <TodoList tasks={tasks}></TodoList>
    </>
  )
}

export default App
