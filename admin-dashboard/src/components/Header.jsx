import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { login, logout } from '../store/slices/userSlice';

function Header() {
  const { count } = useSelector((state) => state.counterSlice);
  const { users, isLogin } = useSelector((state) => state.userSlice);
  const dispatch = useDispatch();
  const loginHandler = () => {
    dispatch(login());
  };
  const logoutHandler = () => {
    dispatch(logout());
  };
  return (
    <>
      <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="#home">Products</Navbar.Brand>
          <Nav className="ms-auto">
            <NavLink className={({ isActive }) => (isActive ? 'nav-link text-danger  ' : 'nav-link')} to="/">
              Home
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? 'nav-link text-danger  ' : 'nav-link')} to="/products">
              Products({count})
            </NavLink>
            <NavLink className={({ isActive }) => (isActive ? 'nav-link text-danger  ' : 'nav-link')} to="/counter">
              Counter
            </NavLink>
            {!isLogin && (
              <button className="btn btn-outline-danger mx-3" onClick={loginHandler}>
                Login
              </button>
            )}
            {isLogin && (
              <>
                <span className="text-warning mx-3">{users}</span>
                <button className="btn btn-outline-danger mx-3" onClick={logoutHandler}>
                  Logout
                </button>
              </>
            )}
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
