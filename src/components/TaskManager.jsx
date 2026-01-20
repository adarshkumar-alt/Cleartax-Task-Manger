import { ClipboardList } from 'lucide-react';
import TaskInput from './TaskInput';
import TaskStats from './TaskStats';
import TaskList from './TaskList';

const TaskManager = () => {
    return (
        <div className="task-manager">
            <div className="header">
                <ClipboardList size={28} color="#4a5568" />
                <h1>ClearTax Task Manager</h1>
            </div>

            <TaskInput />
            <TaskStats />
            <TaskList />


        </div>
    );
};

export default TaskManager;
