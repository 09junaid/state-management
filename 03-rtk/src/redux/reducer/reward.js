import { createAction,createReducer } from "@reduxjs/toolkit";

export const incrementReward=createAction('reward/increment')

const initialState={
  reward:15,
}

export const rewardReducer=createReducer(initialState,(builder)=>{
  builder
  .addCase(incrementReward,(state)=>{
    state.reward++;
  })
})
