
import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from 'react-bootstrap/NavDropdown';

function MyNavbar() {
  return (
    <div >
    <Navbar bg="light" expand="lg" fixed="top" className="shadow-sm rounded-pill px-4 mt-3" >
      <Container>
        <Navbar.Brand href="#home" className="fw-bold  fs-3" >
         Landio
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="">
          <Nav className="ms-auto fs-5  " >
            <Nav.Link href="#home" >Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#services">Features</Nav.Link>
            <Nav.Link href="#contact">Service</Nav.Link>
            <Nav.Link href="#contact">Pricing</Nav.Link>
             <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#contact">contact</Nav.Link>
          </Nav>
         
            <a href="/" className="btn btn-success rounded-pill px-3 fw-semibold">Get Started</a>

        </Navbar.Collapse>
        
         
      </Container>
    </Navbar>
    </div>
  );
}

export default MyNavbar;
