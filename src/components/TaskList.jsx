import { Check, Trash2 } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

const TaskList = () => {
    const { state, dispatch } = useTaskContext();
    const { tasks, filter } = state;

    const filteredTasks = tasks.filter((task) => {
        if (filter === 'Active') return !task.completed;
        if (filter === 'Completed') return task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        return (
            <div className="empty-state">
                <div style={{ fontSize: '40px' }}>👋</div>
                <p className="empty-text">
                    {tasks.length === 0
                        ? "No tasks yet! Add one above"
                        : `No ${filter.toLowerCase()} tasks found`}
                </p>
            </div>
        );
    }

    return (
        <ul className="task-list">
            {filteredTasks.map((task) => (
                <li key={task.id} className="task-item">
                    <div className="task-left">
                        <div
                            className={`checkbox ${task.completed ? 'checked' : ''}`}
                            onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                        >
                            {task.completed && <Check size={12} strokeWidth={3} />}
                        </div>
                        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                            {task.text}
                        </span>
                    </div>
                    <div className="task-actions">
                        <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                            {task.priority}
                        </span>
                        <button
                            className="delete-btn"
                            onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
