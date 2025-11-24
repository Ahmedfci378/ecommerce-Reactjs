import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter', //create type
  initialState: {
    count: 0,
  },
  //Fire Action
  reducers: {
    increaseAction: (state, action) => {
      console.log(action);
      state.count += action.payload;
    },
    decreaseAction: (state, action) => {
      console.log(action);
      state.count -= action.payload;
    },
  },
});

export const { increaseAction, decreaseAction } = counterSlice.actions;

export const counterReducer = counterSlice.reducer;
