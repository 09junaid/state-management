import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

//@ create action
export const createUser = createAsyncThunk(
  "createUser",
  async (isInput, { rejectWithValue }) => {
    const response = await fetch(
      "https://688cb4cfcd9d22dda5ce2b55.mockapi.io/crud" ,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(isInput),
        }
    );
    try {
      const result = await response.json();
      if (!response.ok) {
        return rejectWithValue(result);
      }
      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// @ read user
export const readUser=createAsyncThunk("readUser",async(_,{rejectWithValue})=>{
  const response = await fetch("https://688cb4cfcd9d22dda5ce2b55.mockapi.io/crud");
  try {
    const result=await response.json();
    if(!response.ok){
      return rejectWithValue(result);
    }
    return result;
  } catch (error) {
    return rejectWithValue(error.message);
  }
})

// @ delete user
export const deleteUser=createAsyncThunk("deleteUser",async(id,{rejectWithValue})=>{
  const response = await fetch(`https://688cb4cfcd9d22dda5ce2b55.mockapi.io/crud/${id}`,{
    method:"DELETE",
  });
  try {
    const result=await response.json();
    if(!response.ok){
      return rejectWithValue(result);
    }
    return result;
  } catch (error) {
    return rejectWithValue(error.message);
  }
})
// @ update user
export const updateUser=createAsyncThunk("updateUser",async({ id, updatedData },{rejectWithValue})=>{
  const response = await fetch(`https://688cb4cfcd9d22dda5ce2b55.mockapi.io/crud/${id}`,{
    method:"PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });
  try {
    const result=await response.json();
    if(!response.ok){
      return rejectWithValue(result);
    }
    return result;
  } catch (error) {
    return rejectWithValue(error.message);
  }
})

const initialState = {
  user: [],
  searchUser: [],
  loading: false,
  error: null,
};

export const userDetail = createSlice({
  name: "userDetail",
  initialState,
  reducers: {
    searchUser:{
      reducer:(state,action)=>{
        state.searchUser=state.user.filter((user)=>user.name.toLowerCase().includes(action.payload.toLowerCase()));
      }
    }
  },
  extraReducers:(builder)=>{
    builder
      .addCase(createUser.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(createUser.fulfilled,(state,action)=>{
        state.loading=false;
        state.user.push(action.payload);
      })
      .addCase(createUser.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
      .addCase(readUser.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(readUser.fulfilled,(state,action)=>{
        state.loading=false;
        state.user=action.payload;
      })
      .addCase(readUser.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
      .addCase(deleteUser.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(deleteUser.fulfilled,(state,action)=>{
        state.loading=false;
        state.user=state.user.filter((user)=>user.id!==action.payload.id);
      })
      .addCase(deleteUser.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
      .addCase(updateUser.pending,(state)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(updateUser.fulfilled,(state,action)=>{
        state.loading=false;
        const index = state.user.findIndex((user) => user.id === action.payload.id);
        if (index !== -1) {
          state.user[index] = action.payload;
        }
      })
      .addCase(updateUser.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
  }
});

export const { searchUser } = userDetail.actions;
export default userDetail.reducer;
