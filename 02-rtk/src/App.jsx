import { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import './App.css'
import { addTask, deleteTask, updateTask } from './features/task/taskSlice';

function App() {

const [inputData,setInputData]=useState("")
const [isEdit,setEdit]=useState(false)
const [currentInput,setCurrentInput]=useState(null);

const dispatch=useDispatch();
const {items}=useSelector((state)=>state.task)

const handleSubmit=(e)=>{
  e.preventDefault();
  if (inputData.trim() === "") return;
  if(isEdit){
    dispatch(updateTask({id:currentInput,task:inputData}));
    setEdit(false);
    setCurrentInput(null)
  }else{
    dispatch(addTask(inputData))
  }
  setInputData("")
}

const handleDelete=(id)=>{
  dispatch(deleteTask(id))
}
const handleEdit=(item)=>{
  setInputData(item.task);
  setCurrentInput(item.id)
  setEdit(true);
}
  return (
    <>
      <h1>Task Management</h1>
      <form onSubmit={handleSubmit}>
      <input type="text" value={inputData} onChange={(e)=>setInputData(e.target.value)} />
      <button type='submit'>
        {isEdit?"Update Task":"Add Task"}
      </button>
      </form>
      {items.map((item)=>(
        <ul key={item.id}>
          <li>{item.task}</li>
          <li><button onClick={()=>handleEdit(item)}>Edit</button></li>
          <li><button onClick={()=>handleDelete(item.id)}>Delete</button></li>
        </ul>
      ))}
    </>
  )
}

export default App
