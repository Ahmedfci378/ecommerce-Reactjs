import React from 'react';
//React-Router-Dom
import { BrowserRouter, Route, Routes } from 'react-router-dom';
//Pages
import SharedLayout from './SharedLayout';
import Home from '../Pages/Home';
import Products from '../Pages/Products';
import ProductForm from '../Pages/ProductForm';
import ProductDetails from '../Pages/ProductDetails';
import NotFound from '../Pages/NotFound';
import Counter from '../Pages/Counter';

function MainLayout() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/:id/edit" element={<ProductForm />} />
        <Route path="*" element={<NotFound />} /> */}
        {/* عشان كلهم بادئين ب / */}
        <Route path="/" element={<SharedLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="products/:id/edit" element={<ProductForm />} />
          <Route path="/counter" element={<Counter />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default MainLayout;
