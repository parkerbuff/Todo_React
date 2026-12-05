export function TodoCard(props) {
    const {task} = props
    console.log(task);
    return (
        <div className="card todo-item">
            <p>{task.task}</p>
            <div className="todo-buttons">
                <button disabled={task.complete}>
                    <h6>Complete</h6>
                </button>
                <button>
                    <h6>Delete</h6>
                </button>
            </div>
        </div>

    )
}