import { configureStore } from '@reduxjs/toolkit';
import { counterReducer } from './slices/counterSlice';
import { userReducer } from './slices/userSlice';
import { productReducer } from './slices/productSlice';

export const store = configureStore({
  //main reducer
  reducer: {
    counterSlice: counterReducer,
    userSlice: userReducer,
    productSlice: productReducer,
  },
});
