import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function Header(props) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#home">
          <FaFilm /> Hồ Hoàng An CINEMA
        </Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#movies">Movies</Nav.Link>
          <Nav.Link href="#now-showing">Now Showing</Nav.Link>
          <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
          <Nav.Link href="#my-tickets">
            <FaTicketAlt /> My Tickets ({props.ticketCount})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
