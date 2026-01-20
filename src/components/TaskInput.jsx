import { useRef, useState } from 'react';
import { useTaskContext } from '../context/TaskContext';

const TaskInput = () => {
    const { dispatch } = useTaskContext();
    const inputRef = useRef(null);
    const [priority, setPriority] = useState('Medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = inputRef.current.value.trim();
        if (!text) return;

        const newTask = {
            id: Date.now(),
            text,
            priority,
            completed: false,
        };

        dispatch({ type: 'ADD_TASK', payload: newTask });
        inputRef.current.value = ''; // Reset using ref
        inputRef.current.focus();
    };

    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input-field"
                placeholder="Add a new task..."
                ref={inputRef}
            />
            <select
                className="priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
            <button type="submit" className="add-btn">
                Add Task
            </button>
        </form>
    );
};

export default TaskInput;
