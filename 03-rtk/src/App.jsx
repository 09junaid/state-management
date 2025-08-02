import './App.css'
import { useSelector,useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount, resetCounter } from './redux/slice/counterSlice';
import { incrementReward } from './redux/reducer/reward';
import UserData from './components/UserData';
import Admin from './components/Admin';
function App() {
  const dispatch=useDispatch();
  const {value}=useSelector(state=>state.counter)
  const {reward}=useSelector(state=>state.reward)
const handleIncrement=()=>{
  dispatch(increment());
}
const handleDecrement=()=>{
dispatch(decrement())
}
const handleIncrementByAmount=()=>{
  dispatch(incrementByAmount(5))
}
const handleReset=()=>{
  dispatch(resetCounter());
}

const handleRewardsIncrement=()=>{
  dispatch(incrementReward());
}
  return (
    <>
     <h1>Coutner App</h1>
     <h1>{value}</h1>
     <button onClick={handleIncrement}>Increment</button>
     <button onClick={handleDecrement}>Decrement</button>
     <button onClick={handleIncrementByAmount}>Increment by amount</button>
     <button onClick={handleReset}>Reset</button>

     <h1>Reward</h1>
     <p>Rewards:{reward}</p>
     <button onClick={handleRewardsIncrement}>Increment Rewards</button>
     <UserData/>
     <Admin/>
    </>
  )
}

export default App
