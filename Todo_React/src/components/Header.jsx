export function Header(props) {
    const {tasks} = props
    const tasksLength = tasks.filter(task => {
        return task.complete === false;
    }).length;

    const isTasksPlural = tasks.length !== 1;
    const taskOrTasks = isTasksPlural ? 'tasks' : 'task';
    return (
        <header>
            <h1 className="text-gradient">You have {tasksLength} open {taskOrTasks}.</h1>
        </header>
    )
}