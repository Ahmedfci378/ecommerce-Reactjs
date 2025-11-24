import React, { useEffect, useState } from 'react';
import { MainButton } from '../Custom/MainButton';
import { IoStarSharp } from 'react-icons/io5';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../Api/productApi';
import { useDispatch, useSelector } from 'react-redux';
import { getProductsByIdAction } from '../store/slices/productSlice';

function ProductDetails() {
  const { product } = useSelector((state) => state.productSlice);
  // const test = useParams();
  // console.log(test);
  const { id } = useParams();
  const dispatch = useDispatch();
  console.log(id);
  useEffect(() => {
    dispatch(getProductsByIdAction(id));
  }, []);
  return (
    <>
      <div className="container mt-3 ">
        <h1 className="text-center text-info">More Details</h1>
        <div className=" border p-5 fs-3 rounded mt-5">
          <p className="lead fs-2">
            Product Id: <span className="text-success fw-bold fs-2">{product?.id}</span>
          </p>
          <p className="lead fs-2">
            Product Name: <span className="text-success fw-bold fs-2">{product?.name}</span>
          </p>
          <p className="lead fs-2">
            Product Price: <span className="text-success fw-bold fs-2">{product?.price}</span> $
          </p>
          <div className="rate mb-5">
            <IoStarSharp className="fs-4 text-warning mx-1" />
            <IoStarSharp className="fs-4 text-warning mx-1" />
            <IoStarSharp className="fs-4 text-warning mx-1" />
            <IoStarSharp className="fs-4 text-warning mx-1" />
            <IoStarSharp className="fs-4 text-warning mx-1" />
          </div>
          <Link to="/products">
            <MainButton>Back To Products</MainButton>
          </Link>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
