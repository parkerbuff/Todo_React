export function Tabs(props) {
    const {tasks, currentTab, setTab} = props
    const tabs = ['All', 'Open', 'Completed']
    return (
        <nav className="tab-container">
            {tabs.map((tab, tabIndex) => {
                const numTasks = tab === 'All' ?
                    tasks.length : tab === 'Open' ?
                    tasks.filter(task => !task.complete).length :
                    tasks.filter(task => task.complete).length
                return (
                    <button onClick={() => {
                        setTab(tab);
                    }} key={tabIndex} 
                        className={"tab-button " + 
                            (tab === currentTab ? ' tab-selected' : ' ')}>
                        <h4>{tab} <span>({numTasks})</span></h4>
                    </button>
                )
            })}
        </nav>
    )
}