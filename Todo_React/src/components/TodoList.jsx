import { TodoCard } from "./TodoCard";

export function TodoList(props) {
    const {tasks, currentTab, DeleteTask, CompleteTask} = props
    const filterTaskList = currentTab === 'All' ?
        tasks : currentTab === 'Completed' ?
        tasks.filter(task => task.complete) :
        tasks.filter(task => !task.complete)

    return (
        <>
            {filterTaskList.map(task => {
                return (
                    <TodoCard 
                        key={task.id}
                        task={task}
                        DeleteTask={DeleteTask}
                        CompleteTask={CompleteTask}>
                    </TodoCard>
                )
            })}
            
        </>
    )
}