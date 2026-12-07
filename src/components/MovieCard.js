import React from 'react';
import { Badge, Button, Card } from 'react-bootstrap';

function MovieCard(props) {
  const movie = props.movie;

  const soldOut = movie.availableTickets === 0;

  let status = 'AVAILABLE';
  let badgeColor = 'success';

  if (soldOut) {
    status = 'OUT OF STOCK';
    badgeColor = 'danger';
  }

  return (
    <Card>
      <Card.Img className="movie-image" variant="top" src={movie.image} alt={movie.name} />
      <Card.Body>
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text>Genre: {movie.genre}</Card.Text>
        <Card.Text>Ticket price: {movie.price} VND</Card.Text>
        <Card.Text>Available tickets: {movie.availableTickets}</Card.Text>

        <Card.Text>
          <Badge bg={badgeColor}>{status}</Badge>
        </Card.Text>

        <Button
          disabled={soldOut}
          onClick={function () { props.onBuyTicket(movie.id); }}
        >
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
