import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import ProductList from './ProductList';
import Login from './login';
import Signup from './Signup';
import AddProductForm from './AddProductForm';

function App() {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const isAdmin = userInfo?.isAdmin;

  return (
    // Remove the <Router> wrapper from here
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand as={Link} to="/">E-commerce</Navbar.Brand>
          <Nav className="me-auto">
            {isAdmin && (
              <Nav.Link as={Link} to="/add-product">Add Product</Nav.Link>
            )}
          </Nav>
          <Nav>
            {userInfo ? (
              <Navbar.Text>Signed in as: {userInfo.name}</Navbar.Text>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-light" className="me-2">Login</Button>
                <Button as={Link} to="/signup" variant="light">Signup</Button>
              </>
            )}
          </Nav>
        </Container>
      </Navbar>
      <Container>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/add-product" element={<AddProductForm />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;