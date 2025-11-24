import React, { use, useEffect, useState } from 'react';
import { Form } from 'react-bootstrap';
import { MainButton } from '../Custom/MainButton';
import { addNewProduct, getProductById, updateProduct } from '../Api/productApi';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addNewProductAction, getAllProductsAction, updateProductAction } from '../store/slices/productSlice';

function ProductForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [productForm, setProductForm] = useState({
    name: '',
    price: 0,
  });

  const inputHandler = (e) => {
    // const { name, value } = e.target;
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  // const addHandler = async (e) => {
  //   e.preventDefault();
  //   console.log(productForm);
  //   await addNewProduct(productForm).then((response) => console.log(response));
  //   setProductForm({ name: '', price: 0 });
  //   navigate('/products');
  // };

  //update
  useEffect(() => {
    if (id !== '0') {
      getProductById(id).then((response) => setProductForm(response.data));
    }
  }, []);

  const addHandler = (e) => {
    e.preventDefault();
    if (id === '0') {
      // addNewProduct(productForm).then((response) => navigate('/products'));
      dispatch(addNewProductAction(productForm));
      setProductForm({ name: '', price: 0 });
      navigate('/products');
    } else {
      // updateProduct(id, productForm).then((response) => navigate('/products'));
      dispatch(updateProductAction({ id, productForm }));
      setProductForm({ name: '', price: 0 });
      dispatch(getAllProductsAction());
      navigate('/products');
    }
  };

  return (
    <>
      <div className="container mt-5 ">
        <h1>Product Form</h1>
        <Form onSubmit={addHandler}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Product Name"
              name="name"
              value={productForm.name}
              onChange={inputHandler}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Product Price</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter Product Price"
              name="price"
              value={productForm.price}
              onChange={inputHandler}
            />
          </Form.Group>

          <MainButton>{id === '0' ? 'Add Product' : 'Update Product'}</MainButton>
        </Form>
      </div>
    </>
  );
}

export default ProductForm;
