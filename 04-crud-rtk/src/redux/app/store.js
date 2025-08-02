import { configureStore } from "@reduxjs/toolkit";
import userDetail from "../slice/userSlice.js";
export const store=configureStore({
  reducer:{
    app:userDetail
  },
})