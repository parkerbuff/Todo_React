export function TodoCard(props) {
    const {task, CompleteTask, DeleteTask} = props
    console.log(task);
    return (
        <div className="card todo-item">
            <p>{task.task}</p>
            <div className="todo-buttons">
                <button onClick={() => {CompleteTask(task.id)}} disabled={task.complete}>
                    <h6>Complete</h6>
                </button>
                <button onClick={() => {DeleteTask(task.id)}}>
                    <h6>Delete</h6>
                </button>
            </div>
        </div>

    )
}