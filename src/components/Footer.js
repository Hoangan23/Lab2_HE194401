import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row>
          <Col md={6}>
            <h3>CINEMA TICKET</h3>
            <p>Contact Information: Your contact information</p>
          </Col>
          <Col md={6}>
            <p>Student Name: Hồ Hoàng An</p>
            <p>Student ID: HE194401</p>
            <p>Class Name: block5_e2</p>
            <p>Email Address: hohoangan23@gmail.com</p>
          </Col>
        </Row>
        <p className="mb-0">Copyright CINEMA TICKET</p>
      </Container>
    </footer>
  );
}

export default Footer;
