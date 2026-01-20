import { useTaskContext } from '../context/TaskContext';

const TaskStats = () => {
    const { state, dispatch } = useTaskContext();
    const { tasks, filter } = state;

    const total = tasks.length;
    const active = tasks.filter((t) => !t.completed).length;
    const completed = tasks.filter((t) => t.completed).length;

    const handleFilterChange = (newFilter) => {
        dispatch({ type: 'SET_FILTER', payload: newFilter });
    };

    return (
        <div className="stats-container">
            <div className="filter-group">
                {['All', 'Active', 'Completed'].map((f) => (
                    <button
                        key={f}
                        className={`filter-btn ${filter === f ? 'active' : ''}`}
                        onClick={() => handleFilterChange(f)}
                    >
                        {f}
                    </button>
                ))}
            </div>
            <div className="stats-text">
                Total: {total} &nbsp; Active: {active} &nbsp; Completed: {completed}
            </div>
        </div>
    );
};

export default TaskStats;
