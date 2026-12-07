import React from 'react';
import { Container, Table } from 'react-bootstrap';

function MyTickets(props) {
  return (
    <Container id="my-tickets" className="py-4">
      <h2>MY TICKETS ({props.ticketCount})</h2>

      {props.tickets.length === 0 ? (
        <p>No tickets purchased yet.</p>
      ) : (
        <Table striped bordered responsive>
          <thead>
            <tr>
              <th>Movie</th>
              <th>Tickets</th>
              <th>Ticket price</th>
              <th>Total price</th>
            </tr>
          </thead>
          <tbody>
            {props.tickets.map(function (ticket) {
              return (
                <tr key={ticket.movieId}>
                  <td>{ticket.movieName}</td>
                  <td>{ticket.quantity}</td>
                  <td>{ticket.ticketPrice} VND</td>
                  <td>{ticket.quantity * ticket.ticketPrice} VND</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyTickets;
