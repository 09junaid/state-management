import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

export const counterSlice=createSlice({
  name:"counter",
  initialState,
  reducers:{
    increment:{
      reducer:(state)=>{
        state.value++
      }
    },
    decrement:{
      reducer:(state)=>{
        if(state.value>0){
          state.value--
        }
      }
    },
    incrementByAmount:{
      reducer:(state,action)=>{
        state.value+=action.payload
      }
    },
    resetCounter:{
      reducer:(state)=>{
        state.value=0;
      }
    }
  }
})

export const {increment,decrement,incrementByAmount,resetCounter}=counterSlice.actions
export default counterSlice.reducer