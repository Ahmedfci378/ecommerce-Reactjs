import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decreaseAction, increaseAction } from '../store/slices/counterSlice';

function Counter() {
  const { count } = useSelector((state) => state.counterSlice);
  const { products } = useSelector((state) => state.productSlice);
  console.log(products);
  const dispatch = useDispatch();
  const increase = () => {
    //fire action {type:'INCREASE'}--dispatch
    dispatch(increaseAction(5));
  };

  const decrease = () => {
    //fire action {type:'DECREASE'}--dispatch
    dispatch(decreaseAction(3));
  };

  return (
    <>
      <div className="container p-5">
        {console.log('render counter')}
        <h1>Counter</h1>
        <button className="btn btn-outline-primary" onClick={increase}>
          +
        </button>
        <span className="mx-3 fw-bold ">{count}</span>
        <button className="btn btn-outline-danger" onClick={decrease}>
          -
        </button>
      </div>
    </>
  );
}

export default Counter;
