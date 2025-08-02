import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slice/counterSlice";
import {rewardReducer} from "../reducer/reward";
import accountReducer from "../slice/apiSlice";
import { adminApi } from "../slice/adminSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    reward:rewardReducer,
    account:accountReducer,
    [adminApi.reducerPath]:adminApi.reducer
  },
  middleware:(getDefaultMiddleware)=>
  getDefaultMiddleware().concat(adminApi.middleware),
});