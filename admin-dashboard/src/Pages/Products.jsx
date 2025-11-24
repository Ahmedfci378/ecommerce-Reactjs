import React, { useEffect, useState } from 'react';
import { MainButton } from '../Custom/MainButton';
import { Table } from 'react-bootstrap';
import { FaEdit, FaEye } from 'react-icons/fa';
import { MdDeleteForever } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deleteProductAction, getAllProductsAction } from '../store/slices/productSlice';

function Products() {
  const { products, error, isLoading } = useSelector((state) => state.productSlice);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getAllProductsAction());
  }, [dispatch]);

  const deleteHandler = (productId) => {
    dispatch(deleteProductAction(productId));
  };

  
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="container mt-5 p-5">
        <h1 className="text-center text-muted mb-5">Our Products</h1>
        <div className="d-flex justify-content-between">
          <Link to="0/edit">
            <MainButton>Add Product</MainButton>
          </Link>
          <input
            type="text"
            className="form-control"
            placeholder="Search Products...."
            style={{ width: '50%' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="mt-5">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Id</th>
                <th>Product Name</th>
                <th>Product Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {error && (
                <tr>
                  <td colSpan={4}>{error}</td>
                </tr>
              )}
              {isLoading && (
                <tr>
                  <td colSpan={4}>loading......</td>
                </tr>
              )}
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.price} $</td>
                  <td>
                    <Link to={product.id + '/edit'}>
                      <FaEdit className="mx-2" style={{ color: 'green' }} />
                    </Link>
                    <Link to={product.id}>
                      <FaEye className="mx-2" style={{ color: 'blue' }} />
                    </Link>
                    <MdDeleteForever
                      onClick={() => deleteHandler(product.id)}
                      className="mx-2"
                      style={{ color: 'red', cursor: 'pointer' }}
                    />
                  </td>
                </tr>
              ))}
              {!isLoading && !error && filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-muted">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
}

export default Products;
