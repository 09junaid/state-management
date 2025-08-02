import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAccounts = createAsyncThunk('account/getAccount', async () => {
  const response = await axios.get(`http://localhost:8080/accounts`);
  return response.data;
});

const initialState = {
  userInfo: [],
  loading: 'idle',
  error: null,
};

const apiSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = 'pending';
        state.error = null;
      })
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.userInfo = action.payload;
      })
      .addCase(fetchAccounts.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message;
      });
  },
});

export default apiSlice.reducer;
