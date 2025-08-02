import { createSlice, nanoid } from "@reduxjs/toolkit";

// ### Initial State ###
const initialState = {
  items: [],
};
// ### createSlice ###
const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare:(task)=>{
        return {
          payload: {
            id: nanoid(),
            task,
          },
        }
      }
    },
    deleteTask: {
      reducer: (state,action) => {
        state.items=state.items.filter((item)=>item.id!==action.payload);
      },

    },
    updateTask: {
      reducer: (state,action) => {
        state.items=state.items.map((item)=>item.id===action.payload.id?{...item,...action.payload}:item);
      },
    },
    deleteAllTasks: {
      reducer: (state) => {
        state.items=[]
      },
    },
  },
});

export const { addTask,deleteTask,updateTask,deleteAllTasks } = taskSlice.actions;
export default taskSlice.reducer;
