import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import './App.css'
import { addTask, deleteAllTasks, deleteTask, updateTask } from './features/task/taskSlice';

function App() {
  const [inputData, setInputData] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState(null);

  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.task);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputData.trim() === "") return;

    if (isEditing) {
      // Update existing task
      dispatch(updateTask({ id: currentTaskId, task: inputData }));
      setIsEditing(false);
      setCurrentTaskId(null);
    } else {
      // Add new task
      dispatch(addTask(inputData));
    }
    setInputData("");
  }

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  }

  const handleEdit = (task) => {
    setInputData(task.task);
    setCurrentTaskId(task.id);
    setIsEditing(true);
  }

  const handleDeleteAll=()=>{
    dispatch(deleteAllTasks());
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Task Management</h1>
        <input 
          type="text" 
          value={inputData} 
          onChange={(e) => setInputData(e.target.value)} 
          placeholder="Enter task..."
        />
        <button type='submit'>
          {isEditing ? 'Update Task' : 'Add Task'}
        </button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.task}
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={handleDeleteAll}>Clear All</button>
    </>
  )
}

export default App