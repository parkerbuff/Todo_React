import { TodoCard } from "./TodoCard";

export function TodoList(props) {
    const {tasks} = props
    const tab = 'Open';
    const filterTaskList = tab === 'All' ?
        tasks : tab === 'Completed' ?
        tasks.filter(task => task.complete) :
        tasks.filter(task => !task.complete)

    return (
        <>
            {filterTaskList.map((task, taskIndex) => {
                return (
                    <TodoCard 
                        key={taskIndex}
                        task={task}>
                    </TodoCard>
                )
            })}
            
        </>
    )
}